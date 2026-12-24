/* Network Engineering Study Hub — logika aplikasi.
   Semua teks (UI, teori, soal) berada di data.js dengan bentuk { id, en }. */
(() => {
  'use strict';

  const DATA = window.STUDY_DATA;
  const STORE_KEY = 'netstudy.v1';
  const FIRST_QUIZ_VERSION = '2026-12-24';
  const PASS = 80; // nilai lulus dalam persen
  const LETTERS = ['A', 'B', 'C', 'D'];

  const chapters = DATA.tracks.flatMap((track) =>
    track.chapters.map((chapter, i) => ({ ...chapter, track, number: i + 1 })));
  const chapterById = new Map(chapters.map((c) => [c.id, c]));

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Penyimpanan ---------- */

  const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

  function loadState() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { /* data rusak: mulai baru */ }
    const obj = (key) => (isObject(saved[key]) ? saved[key] : {});
    const state = {
      lang: saved.lang === 'en' ? 'en' : 'id',
      theme: ['dark', 'light'].includes(saved.theme) ? saved.theme : null,
      read: obj('read'),       // { chapterId: true }
      best: obj('best'),       // { chapterId: { score, attempts } }
      days: obj('days'),       // { nomorHari: true }
      quiz: {},                // { chapterId: sesi quiz yang sedang/terakhir dikerjakan }
    };
    for (const [id, session] of Object.entries(obj('quiz'))) {
      if (isValidSession(id, session)) state.quiz[id] = session;
    }
    return state;
  }

  function isValidSession(id, s) {
    const n = chapterById.get(id)?.quiz.length;
    // Jawaban menyimpan indeks soal, jadi hanya berlaku untuk versi soal yang sama.
    // Sesi tanpa versi berasal dari kumpulan soal pertama.
    return Boolean(n) && isObject(s) && (s.version ?? FIRST_QUIZ_VERSION) === DATA.quizVersion && isObject(s.answers)
      && Array.isArray(s.order) && s.order.length === n && s.order.every((x) => x >= 0 && x < n)
      && Array.isArray(s.opts) && s.opts.length === n && s.opts.every((o) => Array.isArray(o) && o.length === 4);
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* mode privat atau penuh */ }
  }

  const state = loadState();

  /* ---------- Bahasa & teks ---------- */

  const t = (text) => text[state.lang];

  function ui(key, vars = {}) {
    return t(DATA.ui[key]).replace(/\{(\w+)\}/g, (_, name) => vars[name]);
  }

  const formatDate = (iso) => new Date(`${iso}T00:00:00`)
    .toLocaleDateString(state.lang === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Markup ringan di data.js: `kode` dan **tebal**
  const rich = (s) => esc(s)
    .replace(/`([^`]+)`/g, '<code class="c">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  /* ---------- Syntax highlighting ---------- */

  const TOKENS = {
    cli: /(?<str>"[^"]*")|(?<num>\b\d{1,3}(?:\.\d{1,3}){3}(?:\/\d{1,2})?\b|\b[0-9a-f]{0,4}(?::[0-9a-f]{0,4}){2,}(?:\/\d{1,3})?|\b\d+(?:[\/.:]\d+)*\b)|(?<bad>\b(?:no|deny|drop|shutdown|discard|reject)\b)/gi,
    py: /(?<com>#.*$)|(?<str>"[^"]*"|'[^']*')|(?<key>\b(?:import|from|as|def|return|for|in|if|else|elif|with|print|try|except|True|False|None)\b)|(?<num>\b\d+\b)/gm,
    json: /(?<key>"[^"]*"(?=\s*:))|(?<str>"[^"]*")|(?<num>\b\d+(?:\.\d+)?\b|\btrue\b|\bfalse\b|\bnull\b)/g,
    yaml: /(?<com>#.*$)|(?<key>^[\s-]*[\w.\-]+(?=:))|(?<str>"[^"]*"|'[^']*')|(?<num>\b\d+\b)/gm,
  };
  const TOKEN_CLASS = { com: 'tk-c', str: 'tk-s', num: 'tk-n', bad: 'tk-x', key: 'tk-k' };

  function paint(code, lang) {
    let out = '';
    let last = 0;
    for (const m of code.matchAll(TOKENS[lang])) {
      const type = Object.keys(m.groups).find((k) => m.groups[k] !== undefined);
      out += esc(code.slice(last, m.index)) + `<span class="${TOKEN_CLASS[type]}">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return out + esc(code.slice(last));
  }

  function highlight(code, lang) {
    if (lang !== 'cli') return paint(code, lang === 'out' ? 'cli' : lang);
    return code.split('\n').map((line) => {
      if (/^\s*!|^#/.test(line)) return `<span class="tk-c">${esc(line)}</span>`;
      const [, prompt, indent, word, rest] = line.match(/^([\w.@\-]+(?:\([\w.\-]+\))?[#>]\s?)?(\s*)(\S*)(.*)$/);
      return (prompt ? `<span class="tk-p">${esc(prompt)}</span>` : '') + indent
        + (/^(no|deny)$/.test(word) ? `<span class="tk-x">${word}</span>` : `<span class="tk-k">${esc(word)}</span>`)
        + paint(rest, 'cli');
    }).join('\n');
  }

  /* ---------- Hitungan progres ---------- */

  const isPassed = (id) => (state.best[id]?.score ?? -1) >= PASS;
  const percent = (part, total) => Math.round((part / total) * 100);

  function trackProgress(track) {
    const read = track.chapters.filter((c) => state.read[c.id]).length;
    const passed = track.chapters.filter((c) => isPassed(c.id)).length;
    return { read, passed, total: track.chapters.length, pct: percent(read + passed, track.chapters.length * 2) };
  }

  function overall() {
    const read = chapters.filter((c) => state.read[c.id]).length;
    const passed = chapters.filter((c) => isPassed(c.id)).length;
    const days = DATA.roadmap.filter((d) => state.days[d.day]).length;
    return { read, passed, days, pct: percent(read + passed + days, chapters.length * 2 + DATA.roadmap.length) };
  }

  function chapterLed(c) {
    if (isPassed(c.id)) return 'up';
    return state.read[c.id] || state.best[c.id] || startedCount(c.id) ? 'warn' : '';
  }

  const startedCount = (id) => Object.keys(state.quiz[id]?.answers ?? {}).length;
  const chapterCode = (c) => `${c.track.name} Ch ${c.number}`;

  /* ---------- Potongan tampilan ---------- */

  const bar = (pct, label) => `<div class="bar" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>`;

  const scoreText = (id) => (state.best[id] ? `${state.best[id].score}%` : ui('noScore'));

  function statusHtml(c) {
    const led = chapterLed(c);
    const label = led === 'up' ? 'stPassed' : led === 'warn' ? 'stProgress' : 'stNew';
    return `<span class="status"><i class="led ${led}"></i>${ui(label)}</span>`;
  }

  const legend = (items) => `<div class="plate-legend">${items.map(([led, key]) => `<span><i class="led ${led}"></i>${ui(key)}</span>`).join('')}</div>`;

  /* ---------- Halaman: Dashboard ---------- */

  function nextStep() {
    const unread = chapters.find((c) => !state.read[c.id] || !isPassed(c.id));
    if (!unread) return null;
    const toQuiz = Boolean(state.read[unread.id]);
    return {
      chapter: unread,
      href: toQuiz ? `#/exam/${unread.id}` : `#/chapter/${unread.id}`,
      action: toQuiz ? (startedCount(unread.id) && !state.quiz[unread.id].done ? 'resumeQuiz' : 'startQuiz') : 'readChapter',
    };
  }

  function viewDashboard() {
    const all = overall();
    const next = nextStep();
    const day = DATA.roadmap.find((d) => !state.days[d.day]);
    const totalQ = chapters.reduce((n, c) => n + c.quiz.length, 0);

    return `
      <div class="grid gap-8">
        <header class="grid gap-3">
          <h1 tabindex="-1">${ui('dashTitle')}</h1>
          <p class="lead">${ui('dashLead', { chapters: chapters.length, questions: totalQ, days: DATA.roadmap.length })}</p>
        </header>

        <section class="faceplate" aria-label="${ui('chapterStatus')}">
          <div class="plate-head">
            <strong>${ui('overall', { pct: all.pct })}</strong>
            ${legend([['up', 'stPassed'], ['warn', 'stProgress'], ['', 'stNew']])}
          </div>
          <div class="port-groups">
            ${DATA.tracks.map((track) => `
              <div class="port-group${track.chapters.length > 9 ? ' full' : ''}">
                <p>${esc(track.name)}</p>
                <div class="ports" style="--cols:${track.chapters.length}">
                  ${chapters.filter((c) => c.track === track).map((c) => `
                    <a class="port" href="#/chapter/${c.id}" title="${esc(t(c.title))}" aria-label="${esc(`${chapterCode(c)}: ${t(c.title)}`)}"><i class="led ${chapterLed(c)}"></i>${c.number}</a>`).join('')}
                </div>
              </div>`).join('')}
          </div>
        </section>

        <section class="grid gap-4 md:grid-cols-2">
          <div class="panel p-5 grid gap-3 content-start" ${next ? `data-track="${next.chapter.track.id}"` : ''}>
            <h2>${ui('nextUp')}</h2>
            ${next ? `
              <p><span class="cable-text">${esc(chapterCode(next.chapter))}</span><br>${esc(t(next.chapter.title))}</p>
              <div><a class="btn btn-primary" href="${next.href}">${ui(next.action)}</a></div>` : `<p>${ui('allDone')}</p>`}
          </div>
          <div class="panel p-5 grid gap-3 content-start">
            <h2>${ui('roadmapShort', { done: all.days, total: DATA.roadmap.length })}</h2>
            <p>${day ? `<strong>${ui('dayN', { n: day.day })}</strong><br>${esc(t(day.title))}` : ui('roadmapDone')}</p>
            <div><a class="btn" href="#/roadmap">${ui('openRoadmap')}</a></div>
          </div>
        </section>

        <section class="grid gap-4">
          <h2>${ui('trackProgress')}</h2>
          <div class="panel rows">
            ${DATA.tracks.map((track) => {
              const p = trackProgress(track);
              return `
                <div class="p-5 grid gap-3" data-track="${track.id}">
                  <div class="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3><a href="#/track/${track.id}">${esc(track.name)}</a> <span class="muted font-sans text-base font-normal">${esc(track.exam)}</span></h3>
                    <span class="muted">${ui('trackCounts', p)}</span>
                  </div>
                  ${bar(p.pct, track.name)}
                </div>`;
            }).join('')}
          </div>
        </section>

        <section class="grid gap-4">
          <h2>${ui('bestScores')}</h2>
          ${scoreTable()}
          <div><button class="btn" type="button" data-action="reset">${ui('reset')}</button></div>
        </section>
      </div>`;
  }

  function scoreTable() {
    return `
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>${ui('chapter')}</th><th>${ui('status')}</th><th>${ui('best')}</th><th>${ui('attempts')}</th></tr></thead>
        <tbody>${chapters.map((c) => `
          <tr data-track="${c.track.id}">
            <th scope="row"><a class="no-underline hover:underline" href="#/exam/${c.id}"><span class="cable-text">${esc(chapterCode(c))}</span><br><span class="font-normal">${esc(t(c.title))}</span></a></th>
            <td>${statusHtml(c)}</td>
            <td>${scoreText(c.id)}</td>
            <td>${state.best[c.id]?.attempts ?? 0}</td>
          </tr>`).join('')}
        </tbody>
      </table></div>`;
  }

  /* ---------- Halaman: Roadmap ---------- */

  function viewRoadmap() {
    const days = DATA.roadmap;
    const done = days.filter((d) => state.days[d.day]).length;
    return `
      <div class="grid gap-8">
        <header class="grid gap-3">
          <h1 tabindex="-1">${ui('navRoadmap')}</h1>
          <p class="lead">${ui('roadmapLead')}</p>
        </header>
        <section class="faceplate" aria-label="${ui('navRoadmap')}">
          <div class="plate-head"><strong id="dayCount">${ui('daysDone', { done, total: days.length })}</strong>${legend([['up', 'dayDone'], ['', 'dayOpen']])}</div>
          <div class="ports wide" style="--cols:15">
            ${days.map((d) => `<button type="button" class="port" data-action="jump" data-target="day-${d.day}" aria-label="${esc(`${ui('dayN', { n: d.day })}: ${t(d.title)}`)}"><i class="led ${state.days[d.day] ? 'up' : ''}" id="led-${d.day}"></i>${d.day}</button>`).join('')}
          </div>
        </section>
        <p class="note">${rich(ui('roadmapNote'))}</p>
        ${DATA.tracks.map((track) => {
          const list = days.filter((d) => d.track === track.id);
          return `
            <section class="grid gap-4" data-track="${track.id}">
              <h2>${esc(track.name)} <span class="muted font-sans text-base font-normal">${ui('dayRange', { from: list[0].day, to: list.at(-1).day })}</span></h2>
              <div class="panel rows">${list.map(dayHtml).join('')}</div>
            </section>`;
        }).join('')}
      </div>`;
  }

  function dayHtml(d) {
    const done = Boolean(state.days[d.day]);
    return `
      <article class="day ${done ? 'done' : ''}" id="day-${d.day}" data-anchor="day-${d.day}">
        <input type="checkbox" id="chk-${d.day}" data-action="day" data-day="${d.day}" ${done ? 'checked' : ''}>
        <div>
          <label for="chk-${d.day}"><h3><span class="cable-text">${ui('dayN', { n: d.day })}</span> ${esc(t(d.title))}</h3></label>
          <ul>${d.tasks.map((task) => `<li>${rich(t(task))}</li>`).join('')}</ul>
          <p class="mt-2 flex flex-wrap gap-x-5 gap-y-1">${d.chapters.map((id) => `<a class="link" href="#/chapter/${id}">${esc(chapterCode(chapterById.get(id)))}</a><a class="link" href="#/exam/${id}">Quiz Ch ${chapterById.get(id).number}</a>`).join('')}</p>
        </div>
      </article>`;
  }

  /* ---------- Halaman: Track ---------- */

  function viewTrack(track) {
    const p = trackProgress(track);
    return `
      <div class="grid gap-8" data-track="${track.id}">
        <header class="grid gap-3">
          <p class="cable-text">${esc(track.exam)}</p>
          <h1 tabindex="-1">${esc(t(track.title))}</h1>
          <p class="lead">${esc(t(track.summary))}</p>
          <div class="max-w-xl grid gap-2 mt-2">${bar(p.pct, track.name)}<span class="muted">${ui('trackCounts', p)}</span></div>
        </header>
        ${track.note ? `<p class="note">${rich(t(track.note))}</p>` : ''}
        <div class="panel rows">
          ${chapters.filter((c) => c.track === track).map((c) => `
            <article class="p-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
              <div class="grid gap-1.5">
                <h2 class="text-[1.5rem]"><span class="cable-text">Ch ${c.number}</span> ${esc(t(c.title))}</h2>
                <p class="muted prose">${esc(t(c.summary))}</p>
                <p class="flex flex-wrap gap-x-5">${statusHtml(c)}<span class="status">${ui('best')}: ${scoreText(c.id)}</span></p>
              </div>
              <div class="flex gap-2">
                <a class="btn btn-primary" href="#/chapter/${c.id}">${ui('readChapter')}</a>
                <a class="btn" href="#/exam/${c.id}">Quiz</a>
              </div>
            </article>`).join('')}
        </div>
      </div>`;
  }

  /* ---------- Halaman: Chapter ---------- */

  const blocks = {
    p: (b) => `<div class="prose"><p>${rich(t(b.text))}</p></div>`,
    list: (b) => `<div class="prose"><ul style="margin-top:0">${b.items.map((i) => `<li>${rich(t(i))}</li>`).join('')}</ul></div>`,
    table: (b) => `
      <figure><figcaption>${rich(t(b.caption))}</figcaption>
        <div class="table-wrap" tabindex="0" role="region" aria-label="${esc(t(b.caption))}"><table class="data-table">
          <thead><tr>${b.head.map((h) => `<th scope="col">${rich(t(h))}</th>`).join('')}</tr></thead>
          <tbody>${b.rows.map((r) => `<tr>${r.map((cell, i) => (i ? `<td>${rich(t(cell))}</td>` : `<th scope="row">${rich(t(cell))}</th>`)).join('')}</tr>`).join('')}</tbody>
        </table></div>
      </figure>`,
    code: (b) => `
      <figure class="cli">
        <div class="cli-head"><span>${rich(t(b.title))}</span><button type="button" data-action="copy">${ui('copy')}</button></div>
        <pre tabindex="0"><code>${highlight(b.code, b.lang)}</code></pre>
      </figure>`,
  };

  /* ---------- Lab: gambar topologi dan konfigurasi ---------- */

  const ICONS = {
    router: '<circle cx="11" cy="11" r="9"/><path d="M11 9V4M9 6l2-2 2 2M11 13v5M9 16l2 2 2-2M5 11h4M7 9l2 2-2 2M17 11h-4M15 9l-2 2 2 2"/>',
    switch: '<rect x="1.5" y="4" width="19" height="14" rx="1.5"/><path d="M5 9h11M14 7l2 2-2 2M17 14H6M8 12l-2 2 2 2"/>',
    pc: '<rect x="2" y="3" width="18" height="12" rx="1.5"/><path d="M8 19h6M11 15v4"/>',
    server: '<rect x="4" y="2" width="14" height="18" rx="1.5"/><path d="M4 8h14M4 14h14M7 5h2M7 11h2M7 17h2"/>',
    cloud: '<path d="M6 17a4 4 0 0 1-.5-8A6 6 0 0 1 17 8a4.5 4.5 0 0 1-.5 9z"/>',
    controller: '<circle cx="11" cy="11" r="3"/><path d="M11 2v6M11 14v6M2 11h6M14 11h6"/>',
  };
  const BOX_LINE = 17;

  function nodeBox(n) {
    const notes = n.notes ?? [];
    const w = Math.max(n.name.length * 10.5 + 50, ...notes.map((x) => x.length * 7.3 + 24));
    return { w, h: 34 + notes.length * BOX_LINE + (notes.length ? 6 : 0) };
  }

  // Titik tempat garis keluar dari kotak perangkat.
  function edgePoint(from, box, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const k = Math.min(box.w / 2 / Math.abs(dx || 1e-6), box.h / 2 / Math.abs(dy || 1e-6));
    return { x: from.x + dx * k, y: from.y + dy * k };
  }

  function linkLine(link, nodes) {
    const a = nodes.get(link.a);
    const b = nodes.get(link.b);
    const shift = link.shift ?? 0; // geser garis untuk link paralel
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const move = (p) => ({ x: p.x - ((b.y - a.y) / len) * shift, y: p.y + ((b.x - a.x) / len) * shift });
    return { p1: move(edgePoint(a, nodeBox(a), b)), p2: move(edgePoint(b, nodeBox(b), a)) };
  }

  const overlaps = (a, b, gap = 0) =>
    Math.abs(a.x - b.x) < (a.w + b.w) / 2 + gap && Math.abs(a.y - b.y) < (a.h + b.h) / 2 + gap;

  function lineHitsBox({ p1, p2 }, box) {
    const steps = Math.ceil(Math.hypot(p2.x - p1.x, p2.y - p1.y) / 4);
    for (let k = 0; k <= steps; k += 1) {
      const point = { x: p1.x + ((p2.x - p1.x) * k) / steps, y: p1.y + ((p2.y - p1.y) * k) / steps, w: 0, h: 0 };
      if (overlaps(point, box)) return true;
    }
    return false;
  }

  // Menaruh nama port dan subnet di samping kabelnya, pada posisi yang tidak
  // menutupi perangkat, kabel lain, atau label yang sudah ditempatkan.
  function placeLabels(topology, lines) {
    const devices = topology.nodes.map((n) => ({ x: n.x, y: n.y, ...nodeBox(n) }));
    const placed = (topology.zones ?? []).map((z) => {
      const w = t(z.label).length * 7.8;
      return { x: z.x + 12 + w / 2, y: z.y + 15, w, h: 16 };
    });
    const wanted = topology.links.flatMap((l, k) => [
      { value: l.aPort, line: lines[k], at: 0, cls: 'port' },
      { value: l.bPort, line: lines[k], at: 1, cls: 'port' },
    ]).concat(topology.links.map((l, k) => ({ value: l.net, line: lines[k], at: 0.5, cls: 'net' })))
      .filter((x) => x.value);

    return wanted.map(({ value, line, at, cls }) => {
      const { p1, p2 } = line;
      const span = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
      const u = { x: (p2.x - p1.x) / span, y: (p2.y - p1.y) / span };
      const w = value.length * 7.2;
      const h = 15;
      const clear = (w / 2) * Math.abs(u.y) + (h / 2) * Math.abs(u.x) + 3;
      const up = u.x >= 0 ? 1 : -1; // sisi atas kabel
      let best = null;
      for (let d = 0; d <= span * 0.5; d += 4) {
        for (const side of [up, -up]) {
          for (const dir of at === 0.5 ? [1, -1] : [at ? -1 : 1]) {
            const along = at * span + d * dir;
            const box = {
              x: p1.x + u.x * along + u.y * clear * side,
              y: p1.y + u.y * along - u.x * clear * side,
              w, h,
            };
            const cost = d
              + (side === (cls === 'net' ? -up : up) ? 0 : 6)
              + devices.filter((o) => overlaps(box, o, 3)).length * 1000
              + placed.filter((o) => overlaps(box, o, 2)).length * 1000
              + lines.filter((o) => lineHitsBox(o, box)).length * 300
              + lines.filter((o) => o !== line && lineHitsBox(o, { ...box, w: w + 32, h: h + 16 })).length * 40
              + (Math.abs(box.x - 400) + w / 2 > 396 || box.y < 10 || box.y > topology.height - 10 ? 1000 : 0);
            if (!best || cost < best.cost) best = { cost, box };
          }
        }
      }
      placed.push(best.box);
      return `<text class="topo-${cls}" x="${best.box.x.toFixed(1)}" y="${(best.box.y + 4.5).toFixed(1)}" text-anchor="middle">${esc(value)}</text>`;
    });
  }

  function topologyHtml(c, active) {
    const { topology, configs } = c.lab;
    const nodes = new Map(topology.nodes.map((n) => [n.name, n]));
    const lines = topology.links.map((l) => linkLine(l, nodes));
    const configured = new Set(configs.map((x) => x.device));
    const summary = topology.links
      .map((l) => `${l.a} ${l.aPort ?? ''} - ${l.b} ${l.bPort ?? ''} ${l.net ?? ''}`.replace(/\s+/g, ' ').trim()).join('; ');
    return `
      <div class="topo" tabindex="0" role="region" aria-label="${ui('topology')}">
        <svg viewBox="0 0 800 ${topology.height}" role="img" aria-label="${esc(`${ui('topology')}: ${summary}`)}">
          ${(topology.zones ?? []).map((z) => `<rect class="topo-zone" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8"/><text class="topo-zone-label" x="${z.x + 12}" y="${z.y + 20}">${esc(t(z.label))}</text>`).join('')}
          ${lines.map(({ p1, p2 }, k) => `<line class="topo-link ${topology.links[k].kind ?? ''}" x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}"/>`).join('')}
          ${placeLabels(topology, lines).join('')}
          ${topology.nodes.map((n) => {
            const { w, h } = nodeBox(n);
            const x = n.x - w / 2;
            const y = n.y - h / 2;
            const can = configured.has(n.name);
            return `
              <g class="topo-node ${can ? 'can' : ''} ${n.name === active ? 'active' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" ${can ? `data-action="lab-device" data-device="${esc(n.name)}"` : ''}>
                <rect width="${w.toFixed(1)}" height="${h}" rx="5"/>
                <svg class="topo-icon" x="9" y="6" width="22" height="22" viewBox="0 0 22 22">${ICONS[n.type]}</svg>
                <text class="topo-name" x="38" y="23">${esc(n.name)}</text>
                ${(n.notes ?? []).map((line, k) => `<text class="topo-note" x="12" y="${23 + (k + 1) * BOX_LINE}">${esc(line)}</text>`).join('')}
              </g>`;
          }).join('')}
        </svg>
      </div>`;
  }

  const labDevice = new Map(); // perangkat yang konfigurasinya sedang dibuka, per chapter

  function labHtml(c) {
    const { lab } = c;
    const active = lab.configs.find((x) => x.device === labDevice.get(c.id)) ?? lab.configs[0];
    return `
      <div class="prose"><p><strong>${esc(t(lab.title))}.</strong> ${rich(t(lab.goal))}</p></div>
      <figure>
        ${topologyHtml(c, active.device)}
        <figcaption class="mt-2">${ui('topologyHint')}</figcaption>
      </figure>
      <h3>${ui('sampleConfig')}</h3>
      <div class="grid gap-3">
        <div><div class="seg" role="group" aria-label="${ui('device')}">
          ${lab.configs.map((x) => `<button type="button" data-action="lab-device" data-device="${esc(x.device)}" aria-pressed="${x === active}">${esc(x.device)}</button>`).join('')}
        </div></div>
        ${blocks.code({ title: active.title ?? { id: active.device, en: active.device }, lang: active.lang ?? 'cli', code: active.code })}
      </div>
      <h3>${ui('labTest')}</h3>
      <div class="prose"><ul style="margin-top:0">${lab.tests.map((x) => `<li>${rich(t(x))}</li>`).join('')}</ul></div>`;
  }

  function viewChapter(c) {
    const i = chapters.indexOf(c);
    const prev = chapters[i - 1];
    const next = chapters[i + 1];
    const read = Boolean(state.read[c.id]);
    const toc = [
      ...c.sections.map((s, n) => [`s-${n}`, t(s.title)]),
      ['s-lab', ui('lab')], ['s-verify', ui('verify')], ['s-key', ui('takeaways')],
    ];
    return `
      <div class="chapter-grid has-toc" data-track="${c.track.id}">
        <article class="grid gap-10 min-w-0">
          <header class="grid gap-3">
            <p><a class="cable-text" href="#/track/${c.track.id}">${esc(c.track.name)}</a> <span class="muted">Chapter ${c.number}</span></p>
            <h1 tabindex="-1">${esc(t(c.title))}</h1>
            <p class="lead">${esc(t(c.summary))}</p>
          </header>
          ${c.sections.map((s, n) => `
            <section class="grid gap-5 min-w-0" id="s-${n}" data-anchor="s-${n}">
              <h2>${esc(t(s.title))}</h2>
              ${s.blocks.map((b) => blocks[b.type](b)).join('')}
            </section>`).join('')}
          <section class="grid gap-5 min-w-0" id="s-lab" data-anchor="s-lab" data-id="${c.id}">
            <h2>${ui('lab')}</h2>
            <div id="labBody" class="grid gap-5">${labHtml(c)}</div>
          </section>
          <section class="grid gap-4 min-w-0" id="s-verify" data-anchor="s-verify">
            <h2>${ui('verify')}</h2>
            <div class="table-wrap" tabindex="0" role="region" aria-label="${ui('verify')}"><table class="data-table">
              <thead><tr><th scope="col">${ui('command')}</th><th scope="col">${ui('lookFor')}</th></tr></thead>
              <tbody>${c.verify.map((v) => `<tr><th scope="row"><code class="c">${esc(v.cmd)}</code></th><td>${rich(t(v.note))}</td></tr>`).join('')}</tbody>
            </table></div>
          </section>
          <section class="takeaways" id="s-key" data-anchor="s-key">
            <h2>${ui('takeaways')}</h2>
            <ol>${c.takeaways.map((k) => `<li><span>${rich(t(k))}</span></li>`).join('')}</ol>
          </section>
          <footer class="grid gap-6 no-print">
            <div class="flex flex-wrap gap-3">
              <button type="button" class="btn ${read ? 'btn-done' : ''}" data-action="read" data-id="${c.id}" aria-pressed="${read}">${read ? ui('markedRead') : ui('markRead')}</button>
              <a class="btn btn-primary" href="#/exam/${c.id}">${ui('takeQuiz', { n: c.quiz.length })}</a>
            </div>
            <div class="flex flex-wrap justify-between gap-3 border-t border-line pt-5">
              ${prev ? `<a class="link" href="#/chapter/${prev.id}">${ui('prev')}: ${esc(chapterCode(prev))}</a>` : '<span></span>'}
              ${next ? `<a class="link" href="#/chapter/${next.id}">${ui('next')}: ${esc(chapterCode(next))}</a>` : ''}
            </div>
          </footer>
        </article>
        <nav class="toc" aria-label="${ui('onThisPage')}">
          <p class="font-semibold mb-2">${ui('onThisPage')}</p>
          ${toc.map(([id, title]) => `<a href="#${id}" data-action="jump" data-target="${id}">${esc(title)}</a>`).join('')}
        </nav>
      </div>`;
  }

  /* ---------- Halaman: Exam Mode ---------- */

  function viewExamList() {
    return `
      <div class="grid gap-8">
        <header class="grid gap-3">
          <h1 tabindex="-1">Exam Mode</h1>
          <p class="lead">${ui('examLead', { pass: PASS })}</p>
          <p class="muted">${ui('quizUpdated', { date: formatDate(DATA.quizVersion) })}</p>
        </header>
        ${DATA.tracks.map((track) => `
          <section class="grid gap-4" data-track="${track.id}">
            <h2>${esc(track.name)} <span class="muted font-sans text-base font-normal">${esc(track.exam)}</span></h2>
            <div class="panel rows">
              ${chapters.filter((c) => c.track === track).map((c) => {
                const s = state.quiz[c.id];
                const active = s && !s.done && startedCount(c.id);
                return `
                  <article class="p-4 sm:px-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                    <div>
                      <h3><span class="cable-text">Ch ${c.number}</span> ${esc(t(c.title))}</h3>
                      <p class="flex flex-wrap gap-x-5 muted">${statusHtml(c)}<span>${ui('best')}: ${scoreText(c.id)}</span>${active ? `<span>${ui('answered', { n: startedCount(c.id), total: c.quiz.length })}</span>` : ''}</p>
                    </div>
                    <div><a class="btn ${active ? 'btn-primary' : ''}" href="#/exam/${c.id}">${ui(active ? 'resumeQuiz' : s?.done ? 'reviewQuiz' : 'startQuiz')}</a></div>
                  </article>`;
              }).join('')}
            </div>
          </section>`).join('')}
      </div>`;
  }

  /* ---------- Quiz ---------- */

  const range = (n) => Array.from({ length: n }, (_, i) => i);

  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // answers menyimpan indeks opsi asli, jadi urutan tampilan dan bahasa bebas berubah.
  function newSession(c, mode, mixed) {
    const n = c.quiz.length;
    return {
      version: DATA.quizVersion,
      mode,
      order: mixed ? shuffle(range(n)) : range(n),
      opts: range(n).map(() => (mixed ? shuffle(range(4)) : range(4))),
      answers: {},
      done: false,
      filter: 'all',
    };
  }

  function session(c) {
    return (state.quiz[c.id] ??= newSession(c, 'practice', false));
  }

  const isLocked = (s, q) => s.done || (s.mode === 'practice' && s.answers[q] !== undefined);
  const isCorrect = (c, s, q) => s.answers[q] === c.quiz[q].answer;
  const isWrong = (c, s, q) => isLocked(s, q) && !isCorrect(c, s, q);
  const correctCount = (c, s) => s.order.filter((q) => isCorrect(c, s, q)).length;

  function visibleQuestions(c, s) {
    if (s.filter === 'wrong') return s.order.filter((q) => isWrong(c, s, q));
    if (s.filter === 'open') return s.order.filter((q) => s.answers[q] === undefined);
    return s.order;
  }

  function viewQuiz(c) {
    const s = session(c);
    return `
      <div class="grid gap-6 max-w-4xl" data-track="${c.track.id}" id="quiz" data-id="${c.id}">
        <header class="grid gap-3">
          <p><a class="cable-text" href="#/exam">Exam Mode</a> <span class="muted">${esc(chapterCode(c))}</span></p>
          <h1 tabindex="-1">${esc(t(c.title))}</h1>
          <p><a class="link" href="#/chapter/${c.id}">${ui('backToChapter')}</a></p>
        </header>
        <div id="quizPanel" class="grid gap-6">${quizPanel(c, s)}</div>
        <div id="quizList" class="grid gap-5">${quizList(c, s)}</div>
        <div id="quizFoot" class="flex flex-wrap gap-3">${quizFoot(c, s)}</div>
      </div>`;
  }

  function quizPanel(c, s) {
    const total = c.quiz.length;
    const answered = Object.keys(s.answers).length;
    const wrong = s.order.filter((q) => isWrong(c, s, q)).length;
    const open = total - answered;
    const seg = (action, name, value, label, disabled) => `<button type="button" data-action="${action}" data-value="${value}" aria-pressed="${s[name] === value}" ${disabled ? 'disabled' : ''}>${label}</button>`;

    const led = (q) => {
      if (s.answers[q] === undefined) return s.done ? 'down' : '';
      if (!isLocked(s, q)) return 'warn';
      return isCorrect(c, s, q) ? 'up' : 'down';
    };
    const ledName = { up: 'correct', down: 'wrong', warn: 'chosen', '': 'notAnswered' };

    return `
      ${s.done ? resultHtml(c, s) : `
        <div class="grid gap-2">
          <div><div class="seg" role="group" aria-label="${ui('mode')}">
            ${seg('mode', 'mode', 'practice', ui('modePractice'), answered && s.mode !== 'practice')}
            ${seg('mode', 'mode', 'exam', ui('modeExam'), answered && s.mode !== 'exam')}
          </div></div>
          <p class="muted">${ui(s.mode === 'practice' ? 'modePracticeHint' : 'modeExamHint')}${answered ? ` ${ui('modeLocked')}` : ''}</p>
        </div>`}
      <section class="faceplate" aria-label="${ui('questionNav')}">
        <div class="plate-head"><strong>${ui('answered', { n: answered, total })}</strong>
          ${legend(s.mode === 'practice' || s.done ? [['up', 'correct'], ['down', 'wrong'], ['', 'notAnswered']] : [['warn', 'chosen'], ['', 'notAnswered']])}
        </div>
        <div class="ports" style="--cols:10">
          ${s.order.map((q, i) => `<button type="button" class="port" data-action="goto" data-q="${q}" aria-label="${ui('questionN', { n: i + 1 })}, ${ui(ledName[led(q)])}"><i class="led ${led(q)}"></i>${i + 1}</button>`).join('')}
        </div>
      </section>
      <div><div class="seg" role="group" aria-label="${ui('filter')}">
        ${seg('filter', 'filter', 'all', `${ui('filterAll')} (${total})`)}
        ${seg('filter', 'filter', 'wrong', `${ui('filterWrong')} (${wrong})`, s.mode === 'exam' && !s.done)}
        ${s.done ? '' : seg('filter', 'filter', 'open', `${ui('filterOpen')} (${open})`)}
      </div></div>`;
  }

  function resultHtml(c, s) {
    const right = correctCount(c, s);
    const total = c.quiz.length;
    const pct = percent(right, total);
    const best = state.best[c.id];
    return `
      <section class="panel p-6 flex flex-wrap items-center gap-x-8 gap-y-4" id="result" tabindex="-1">
        <div class="big-score" style="color:var(--${pct >= PASS ? 'up' : 'warn'})">${pct}%</div>
        <div class="grid gap-1 flex-1 min-w-60">
          <h2>${ui(pct >= PASS ? 'passed' : 'notPassed')}</h2>
          <p>${ui('resultLine', { right, total, pass: PASS })}</p>
          <p class="muted">${ui('bestLine', { best: best?.score ?? pct, attempts: best?.attempts ?? 1 })}</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button class="btn btn-primary" type="button" data-action="retake">${ui('retake')}</button>
          ${right < total ? `<button class="btn" type="button" data-action="filter" data-value="wrong">${ui('showWrong', { n: total - right })}</button>` : ''}
        </div>
      </section>`;
  }

  function quizList(c, s) {
    const list = visibleQuestions(c, s);
    if (!list.length) return `<p class="note">${ui(s.filter === 'wrong' ? 'emptyWrong' : 'emptyOpen')}</p>`;
    return list.map((q) => questionHtml(c, s, q)).join('');
  }

  function questionHtml(c, s, q) {
    const item = c.quiz[q];
    const locked = isLocked(s, q);
    const picked = s.answers[q];
    const options = s.opts[q].map((o, i) => {
      const right = locked && o === item.answer;
      const wrong = locked && o === picked && o !== item.answer;
      const mark = right ? ui('correctAnswer') : wrong ? ui('yourAnswer') : '';
      return `
        <label class="opt ${o === picked ? 'picked' : ''} ${right ? 'right' : ''} ${wrong ? 'wrong' : ''}">
          <input type="radio" name="q-${q}" id="q-${q}-${o}" data-action="answer" data-q="${q}" data-o="${o}" ${o === picked ? 'checked' : ''} ${locked ? 'disabled' : ''}>
          <b>${LETTERS[i]}</b><span>${rich(t(item.options[o]))}</span>${mark ? `<span class="mark">${mark}</span>` : ''}
        </label>`;
    }).join('');

    const verdict = picked === undefined ? 'notAnswered' : picked === item.answer ? 'correct' : 'wrong';
    return `
      <div class="q ${locked ? 'locked' : ''}" id="question-${q}" data-anchor="question-${q}" tabindex="-1" role="radiogroup" aria-labelledby="qt-${q}">
        <div class="q-text" id="qt-${q}"><span class="q-num">${s.order.indexOf(q) + 1}</span><span>${rich(t(item.q))}</span></div>
        <div class="opts">${options}</div>
        ${locked ? `<div class="why"><strong style="color:var(--${verdict === 'correct' ? 'up' : 'down'})">${ui(verdict)}</strong><p>${rich(t(item.why))}</p></div>` : ''}
      </div>`;
  }

  function quizFoot(c, s) {
    const answered = Object.keys(s.answers).length;
    if (s.done) return `<button class="btn btn-primary" type="button" data-action="retake">${ui('retake')}</button><a class="btn" href="#/exam">${ui('allExams')}</a>`;
    return `
      <button class="btn btn-primary" type="button" data-action="submit" ${answered ? '' : 'disabled'}>${ui('submit')}</button>
      <button class="btn" type="button" data-action="retake" ${answered ? '' : 'disabled'}>${ui('restart')}</button>`;
  }

  function refreshQuiz(c, { list = true } = {}) {
    const s = session(c);
    $('#quizPanel').innerHTML = quizPanel(c, s);
    if (list) $('#quizList').innerHTML = quizList(c, s);
    $('#quizFoot').innerHTML = quizFoot(c, s);
    renderNav();
  }

  function answerQuestion(c, q, option) {
    const s = session(c);
    if (isLocked(s, q)) return;
    s.answers[q] = option;
    if (s.mode === 'practice' && Object.keys(s.answers).length === c.quiz.length) {
      finishQuiz(c, { stay: true });
      return;
    }
    save();
    $(`#question-${q}`).outerHTML = questionHtml(c, s, q);
    if (isLocked(s, q)) {
      $(`#question-${q}`).focus({ preventScroll: true });
      announce(ui(isCorrect(c, s, q) ? 'correct' : 'wrong'));
    } else {
      $(`#q-${q}-${option}`).focus({ preventScroll: true });
    }
    refreshKeepingPlace(() => refreshQuiz(c, { list: false }));
  }

  function finishQuiz(c, { stay = false } = {}) {
    const s = session(c);
    s.done = true;
    s.filter = 'all';
    const score = percent(correctCount(c, s), c.quiz.length);
    const prev = state.best[c.id];
    state.best[c.id] = { score: Math.max(score, prev?.score ?? 0), attempts: (prev?.attempts ?? 0) + 1 };
    save();
    announce(ui('scoreIs', { score }));
    if (stay) {
      // Mode latihan: pembahasan soal terakhir harus terbaca dulu.
      refreshKeepingPlace(() => refreshQuiz(c));
    } else {
      refreshQuiz(c);
      window.scrollTo({ top: 0, behavior: 'instant' });
      $('#result').focus({ preventScroll: true });
    }
  }

  /* ---------- Navigasi samping ---------- */

  function renderNav() {
    const [page, arg] = currentRoute();
    const activeTrack = page === 'track' ? arg : page === 'chapter' ? chapterById.get(arg)?.track.id : null;
    const link = (href, label, active, count = '') => `<a class="nav-link" href="${href}" ${active ? 'aria-current="page"' : ''}>${label}${count ? `<span class="count">${count}</span>` : ''}</a>`;
    const all = overall();
    $('#sidebar').innerHTML = `
      <div class="grid gap-1" style="display:grid;gap:.25rem">
        ${link('#/dashboard', ui('navDashboard'), page === 'dashboard', `${all.pct}%`)}
        ${link('#/roadmap', ui('navRoadmap'), page === 'roadmap', `${all.days}/${DATA.roadmap.length}`)}
        ${DATA.tracks.map((track) => {
          const p = trackProgress(track);
          return `<div data-track="${track.id}">
            ${link(`#/track/${track.id}`, ui('navTrack', { name: esc(track.name) }), page === 'track' && arg === track.id, `${p.read}/${p.total}`)}
            ${activeTrack === track.id ? `<div class="nav-sub">${track.chapters.map((c, i) => link(`#/chapter/${c.id}`, `${i + 1}. ${esc(t(c.title))}`, page === 'chapter' && arg === c.id)).join('')}</div>` : ''}
          </div>`;
        }).join('')}
        ${link('#/exam', 'Exam Mode', page === 'exam', `${all.passed}/${chapters.length}`)}
      </div>`;
  }

  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    const btn = $('.menu-btn');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', ui(open ? 'closeMenu' : 'openMenu'));
  }

  /* ---------- Router ---------- */

  function currentRoute() {
    const [page = 'dashboard', arg] = location.hash.replace(/^#\/?/, '').split('/');
    return [page || 'dashboard', arg];
  }

  function resolveView() {
    const [page, arg] = currentRoute();
    const chapter = chapterById.get(arg);
    const track = DATA.tracks.find((x) => x.id === arg);
    if (page === 'roadmap') return [viewRoadmap(), ui('navRoadmap')];
    if (page === 'track' && track) return [viewTrack(track), t(track.title)];
    if (page === 'chapter' && chapter) return [viewChapter(chapter), t(chapter.title)];
    if (page === 'exam' && chapter) return [viewQuiz(chapter), `Quiz: ${t(chapter.title)}`];
    if (page === 'exam') return [viewExamList(), 'Exam Mode'];
    return [viewDashboard(), ui('navDashboard')];
  }

  function render() {
    const [html, title] = resolveView();
    $('#view').innerHTML = html;
    document.title = `${title} | Network Engineering Study Hub`;
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    $$('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', ui(el.dataset.i18nLabel)); });
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
    applyTheme();
    renderNav();
  }

  // Panjang teks ID dan EN berbeda; jaga agar bagian yang sedang dibaca tetap di tempatnya.
  function refreshKeepingPlace(update) {
    const anchor = $$('[data-anchor]').find((el) => el.getBoundingClientRect().bottom > 80);
    const key = anchor?.dataset.anchor;
    const before = anchor?.getBoundingClientRect().top;
    const inAnchor = before !== undefined && before < window.innerHeight;
    const y = window.scrollY;
    update();
    const after = inAnchor ? $(`[data-anchor="${key}"]`) : null;
    const top = after ? window.scrollY + after.getBoundingClientRect().top - before : y;
    window.scrollTo({ top, behavior: 'instant' });
  }

  /* ---------- Tema, dialog, pengumuman ---------- */

  const isDark = () => (state.theme ? state.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);

  function applyTheme() {
    const dark = isDark();
    document.documentElement.classList.toggle('dark', dark);
    $('meta[name="theme-color"]').content = dark ? '#0f191f' : '#e9eef0';
    const label = ui(dark ? 'toLight' : 'toDark');
    $('#themeBtn').setAttribute('aria-label', label);
    $('#themeBtn').title = label;
  }

  function announce(message) { $('#live').textContent = message; }

  function ask(title, text, okLabel) {
    const dlg = $('#dialog');
    $('#dlgTitle').textContent = title;
    $('#dlgText').textContent = text;
    $('#dlgOk').textContent = okLabel;
    $('#dlgCancel').textContent = ui('cancel');
    dlg.returnValue = 'cancel';
    dlg.showModal();
    return new Promise((resolve) => {
      dlg.addEventListener('close', () => resolve(dlg.returnValue === 'ok'), { once: true });
    });
  }

  /* ---------- Aksi ---------- */

  const quizChapter = () => chapterById.get($('#quiz')?.dataset.id);

  const clickActions = {
    reload() { location.reload(); },
    skip(el, event) {
      event.preventDefault();
      $('#view').focus();
    },
    menu: () => setMenu(!document.body.classList.contains('menu-open')),
    'menu-close': () => setMenu(false),

    lang(el) {
      if (state.lang === el.dataset.lang) return;
      state.lang = el.dataset.lang;
      save();
      refreshKeepingPlace(render);
    },

    theme() {
      state.theme = isDark() ? 'light' : 'dark';
      save();
      applyTheme();
    },

    read(el) {
      const id = el.dataset.id;
      if (state.read[id]) delete state.read[id]; else state.read[id] = true;
      save();
      const read = Boolean(state.read[id]);
      el.classList.toggle('btn-done', read);
      el.setAttribute('aria-pressed', String(read));
      el.textContent = ui(read ? 'markedRead' : 'markRead');
      renderNav();
    },

    'lab-device'(el) {
      const c = chapterById.get(el.closest('#s-lab').dataset.id);
      const scroll = $('.topo').scrollLeft;
      labDevice.set(c.id, el.dataset.device);
      refreshKeepingPlace(() => { $('#labBody').innerHTML = labHtml(c); });
      $('.topo').scrollLeft = scroll;
      $('#labBody .seg [aria-pressed="true"]').focus({ preventScroll: true });
    },

    jump(el, event) {
      event.preventDefault();
      $(`#${el.dataset.target}`)?.scrollIntoView();
    },

    async copy(el) {
      const code = $('code', el.closest('.cli')).textContent;
      try {
        await navigator.clipboard.writeText(code);
        el.textContent = ui('copied');
      } catch {
        el.textContent = ui('copyFailed');
      }
      setTimeout(() => { el.textContent = ui('copy'); }, 1600);
    },

    async reset() {
      if (!await ask(ui('resetTitle'), ui('resetText'), ui('resetOk'))) return;
      Object.assign(state, { read: {}, best: {}, days: {}, quiz: {} });
      save();
      render();
    },

    mode(el) {
      const c = quizChapter();
      const s = session(c);
      if (Object.keys(s.answers).length) return;
      s.mode = el.dataset.value;
      s.filter = 'all';
      save();
      refreshQuiz(c);
      $(`[data-action="mode"][data-value="${s.mode}"]`)?.focus();
    },

    filter(el) {
      const c = quizChapter();
      const s = session(c);
      s.filter = el.dataset.value;
      save();
      refreshQuiz(c);
      $(`.seg [data-action="filter"][data-value="${s.filter}"]`)?.focus();
    },

    goto(el) {
      const c = quizChapter();
      const s = session(c);
      const q = Number(el.dataset.q);
      if (!visibleQuestions(c, s).includes(q)) {
        s.filter = 'all';
        save();
        refreshQuiz(c);
      }
      const card = $(`#question-${q}`);
      card.scrollIntoView();
      card.focus({ preventScroll: true });
    },

    async submit() {
      const c = quizChapter();
      const open = c.quiz.length - Object.keys(session(c).answers).length;
      if (open && !await ask(ui('submitTitle'), ui('submitText', { n: open }), ui('submitOk'))) return;
      finishQuiz(c);
    },

    async retake() {
      const c = quizChapter();
      const s = session(c);
      if (!s.done && !await ask(ui('restartTitle'), ui('restartText'), ui('restart'))) return;
      state.quiz[c.id] = newSession(c, s.mode, true);
      save();
      refreshQuiz(c);
      window.scrollTo({ top: 0, behavior: 'instant' });
      $('h1').focus({ preventScroll: true });
    },
  };

  const changeActions = {
    day(el) {
      const day = Number(el.dataset.day);
      if (el.checked) state.days[day] = true; else delete state.days[day];
      save();
      el.closest('.day').classList.toggle('done', el.checked);
      $(`#led-${day}`).classList.toggle('up', el.checked);
      $('#dayCount').textContent = ui('daysDone', { done: overall().days, total: DATA.roadmap.length });
      renderNav();
    },
    answer(el) {
      answerQuestion(quizChapter(), Number(el.dataset.q), Number(el.dataset.o));
    },
  };

  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-action]');
    if (el && clickActions[el.dataset.action]) clickActions[el.dataset.action](el, event);
  });

  document.addEventListener('change', (event) => {
    changeActions[event.target.dataset?.action]?.(event.target);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setMenu(false);
      $('.menu-btn').focus();
    }
  });

  window.addEventListener('hashchange', () => {
    setMenu(false);
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
    $('h1')?.focus({ preventScroll: true });
  });

  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!state.theme) applyTheme(); });

  // Sinkronkan jika aplikasi dibuka di dua tab.
  window.addEventListener('storage', (event) => {
    if (event.key !== STORE_KEY) return;
    Object.assign(state, loadState());
    refreshKeepingPlace(render);
  });

  /* ---------- Pemberitahuan versi baru ---------- */

  // Tab yang dibiarkan terbuka tidak memuat ulang file, jadi periksa saat tab dipakai lagi.
  const UPDATE_INTERVAL = 60 * 1000;
  let lastUpdateCheck = Date.now();

  async function checkForUpdate() {
    if (document.hidden || !$('#update').hidden || Date.now() - lastUpdateCheck < UPDATE_INTERVAL) return;
    lastUpdateCheck = Date.now();
    try {
      const changed = await Promise.all(Object.entries(window.APP_STAMPS ?? {}).map(async ([file, stamp]) => {
        const res = await fetch(file, { method: 'HEAD', cache: 'no-cache' });
        const latest = res.headers.get('last-modified') || res.headers.get('etag');
        return res.ok && Boolean(stamp && latest) && latest !== stamp;
      }));
      if (changed.includes(true)) $('#update').hidden = false;
    } catch { /* offline: coba lagi nanti */ }
  }

  document.addEventListener('visibilitychange', checkForUpdate);
  window.addEventListener('focus', checkForUpdate);
  window.addEventListener('hashchange', checkForUpdate);

  /* ---------- Posisi baca saat halaman dimuat ulang ---------- */

  // Halaman digambar setelah browser selesai memuat, jadi browser tidak bisa memulihkan posisinya sendiri.
  const SCROLL_KEY = 'netstudy.scroll';

  function restoreScroll() {
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(SCROLL_KEY)); } catch { /* mode privat */ }
    const type = performance.getEntriesByType('navigation')[0]?.type;
    if (saved?.hash !== location.hash || !['reload', 'back_forward'].includes(type)) return;
    requestAnimationFrame(() => window.scrollTo({ top: saved.y, behavior: 'instant' }));
  }

  window.addEventListener('pagehide', () => {
    try { sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ hash: location.hash, y: window.scrollY })); } catch { /* mode privat */ }
  });

  render();
  restoreScroll();
})();
