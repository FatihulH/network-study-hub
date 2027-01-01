#!/usr/bin/env node
/* Memeriksa kumpulan soal baru lalu memasangnya ke data.js.
   Pemakaian: node tools/update-quiz.js <folder> <YYYY-MM-DD> [--add] [--check]
     --add    tambahkan ke soal yang ada, bukan menggantinya
     --check  periksa saja, data.js tidak diubah
   Format file soal dijelaskan di README.md. */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'data.js');
const MIN_PER_CHAPTER = 20;

const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith('--'));
const [folder, version] = args.filter((a) => !a.startsWith('--'));
const add = flags.includes('--add');

if (!folder || !/^\d{4}-\d{2}-\d{2}$/.test(version ?? '') || flags.some((f) => !['--add', '--check'].includes(f))) {
  console.error('Pemakaian: node tools/update-quiz.js <folder> <YYYY-MM-DD> [--add] [--check]');
  process.exit(2);
}

function load(source) {
  const context = { window: {} };
  vm.runInNewContext(source, context);
  return context.window.STUDY_DATA;
}

const normalize = (text) => text.toLowerCase().replace(/\s+/g, ' ').trim();
const errors = [];
const warnings = [];

/* ---------- Membaca file soal ---------- */

function bilingual(text, where, required) {
  const parts = text.split(' || ').map((s) => s.trim());
  if (parts.length > 2 || parts.some((s) => !s) || (required && parts.length !== 2)) {
    errors.push(`${where}: teks harus "Indonesia || English"`);
  }
  return { id: parts[0], en: parts[1] ?? parts[0] };
}

function parse(file, chapterId) {
  const questions = [];
  let current = null;
  fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const where = `${chapterId}:${i + 1}`;
    const mark = line.slice(0, 2);
    const text = line.slice(2);
    if (mark === '? ') {
      current = { where, q: bilingual(text, where, true), correct: [], wrong: [], why: null };
      questions.push(current);
    } else if (!current) errors.push(`${where}: baris sebelum soal pertama`);
    else if (mark === '+ ') current.correct.push(bilingual(text, where, false));
    else if (mark === '- ') current.wrong.push(bilingual(text, where, false));
    else if (mark === '! ' && !current.why) current.why = bilingual(text, where, true);
    else errors.push(`${where}: baris tidak dikenal`);
  });
  for (const item of questions) {
    if (item.correct.length !== 1 || item.wrong.length !== 3 || !item.why) {
      errors.push(`${item.where}: butuh 1 opsi benar (+), 3 opsi salah (-), dan 1 penjelasan (!)`);
    }
    for (const lang of ['id', 'en']) {
      if (new Set([...item.correct, ...item.wrong].map((o) => o[lang])).size !== 4) {
        errors.push(`${item.where}: ada opsi yang sama (${lang})`);
      }
    }
  }
  return questions;
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Posisi jawaban benar dibagi rata di A, B, C, dan D. Titik awalnya acak, agar sisa pembagian
// (misalnya 5 soal) tidak selalu jatuh di A.
function finish(questions) {
  const start = Math.floor(Math.random() * 4);
  const positions = shuffle(questions.map((_, i) => (start + i) % 4));
  return questions.map((item, i) => {
    const options = shuffle(item.wrong);
    options.splice(positions[i], 0, item.correct[0]);
    return { q: item.q, options, answer: positions[i], why: item.why };
  });
}

/* ---------- Soal yang pernah dipakai ---------- */

function usedQuestions(source) {
  const used = new Set();
  const collect = (text) => {
    for (const track of load(text).tracks) {
      for (const chapter of track.chapters) chapter.quiz.forEach((item) => used.add(normalize(item.q.en)));
    }
  };
  collect(source);
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
    warnings.push('riwayat Git tidak lengkap (shallow clone); jalankan "git fetch --unshallow" agar semua soal lama ikut diperiksa');
  }
  for (const commit of git('log', '--format=%H', '--', 'data.js').split('\n').filter(Boolean)) {
    collect(git('show', `${commit}:data.js`));
  }
  return used;
}

/* ---------- Menulis data.js ---------- */

const text = (t, indent) => {
  const line = `{ id: ${JSON.stringify(t.id)}, en: ${JSON.stringify(t.en)} }`;
  return line.length < 110 ? line
    : `{\n${indent}  id: ${JSON.stringify(t.id)},\n${indent}  en: ${JSON.stringify(t.en)},\n${indent}}`;
};

function serialize(item) {
  const i = ' '.repeat(14);
  return `            {
${i}q: ${text(item.q, i)},
${i}options: [
${item.options.map((o) => `${i}  ${text(o, `${i}  `)},`).join('\n')}
${i}],
${i}answer: ${item.answer},
${i}why: ${text(item.why, i)},
            },`;
}

function install(source, chapterId, questions) {
  const start = source.indexOf(`          id: "${chapterId}",\n`);
  const open = source.indexOf('          quiz: [\n', start);
  const close = source.indexOf('\n          ],', open);
  if (start < 0 || open < 0 || close < 0) throw new Error(`${chapterId} tidak ditemukan di data.js`);
  const from = add ? close : open + '          quiz: ['.length;
  return `${source.slice(0, from)}\n${questions.map(serialize).join('\n')}${source.slice(close)}`;
}

/* ---------- Jalankan ---------- */

const source = fs.readFileSync(DATA_FILE, 'utf8');
const data = load(source);
const chapters = data.tracks.flatMap((track) => track.chapters);
const used = usedQuestions(source);
let output = source;

if (version <= data.quizVersion) errors.push(`versi ${version} harus lebih baru dari ${data.quizVersion}`);

for (const chapter of chapters) {
  const file = path.join(folder, `${chapter.id}.txt`);
  if (!fs.existsSync(file)) {
    errors.push(`${chapter.id}.txt tidak ada`);
    continue;
  }
  const questions = parse(file, chapter.id);
  const total = questions.length + (add ? chapter.quiz.length : 0);
  if (total < MIN_PER_CHAPTER) errors.push(`${chapter.id}: ${total} soal, minimal ${MIN_PER_CHAPTER}`);
  let longest = 0;
  for (const item of questions) {
    const key = normalize(item.q.en);
    if (used.has(key)) errors.push(`${item.where}: soal sudah pernah dipakai`);
    used.add(key);
    if (item.wrong.every((o) => o.id.length < item.correct[0]?.id.length)) longest++;
  }
  if (longest > questions.length / 2) {
    warnings.push(`${chapter.id}: opsi benar paling panjang di ${longest} dari ${questions.length} soal, sehingga mudah ditebak`);
  }
  if (!errors.length) output = install(output, chapter.id, finish(questions));
}

warnings.forEach((w) => console.warn(`Peringatan: ${w}`));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

output = output.replace(/quizVersion: "[^"]*"/, `quizVersion: "${version}"`);
const counts = load(output).tracks.flatMap((track) => track.chapters.map((c) => `${c.id} ${c.quiz.length}`));
if (!flags.includes('--check')) fs.writeFileSync(DATA_FILE, output);
console.log(`${flags.includes('--check') ? 'Lolos pemeriksaan' : 'data.js diperbarui'} (${version}): ${counts.join(', ')}`);
