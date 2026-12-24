# Network Engineering Study Hub

Aplikasi belajar CCNA, CCNP ENCOR, CCIE Enterprise, dan Juniper (JNCIA-Junos, JNCIS-ENT, JNCIP-ENT) dalam bahasa Indonesia dan English: 32 chapter dengan gambar topologi dan contoh konfigurasi, 640 soal, dan roadmap 46 hari. HTML, CSS, dan JavaScript murni, tanpa proses build.

## Struktur

```
├── index.html    kerangka halaman, font, dan Tailwind CSS (CDN)
├── style.css     warna, tema gelap/terang, dan komponen
├── app.js        navigasi, bahasa, quiz, dan penyimpanan progres
├── data.js       semua teks: UI, teori, lab, soal, dan roadmap { id, en }
├── .nojekyll     membuat GitHub Pages menyajikan file apa adanya
├── tools/update-quiz.js   memeriksa dan memasang kumpulan soal baru
└── README.md
```

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub, lalu unggah semua file di folder ini ke branch `main` (posisi `index.html` harus di folder paling atas).
2. Buka **Settings > Pages**.
3. Pada **Source**, pilih **Deploy from a branch**, lalu branch `main` dan folder `/ (root)`. Klik **Save**.
4. Setelah satu atau dua menit, situs tersedia di `https://<username>.github.io/<nama-repo>/`.

`.nojekyll` adalah file tersembunyi. Aplikasi tetap berjalan jika file itu tidak ikut terunggah.

## Pembaruan langsung terlihat

GitHub Pages meminta browser menyimpan file selama 10 menit. Karena itu `index.html` menanyakan versi terbaru `style.css`, `data.js`, dan `app.js` ke server setiap kali halaman dibuka. File yang tidak berubah tidak diunduh ulang. Tab yang sudah lama terbuka menampilkan tombol **Muat ulang** jika ada versi baru.

## Mencoba di komputer sendiri

Buka `index.html` langsung di browser, atau jalankan `python3 -m http.server` lalu buka `http://localhost:8000`. Koneksi internet dibutuhkan untuk memuat Tailwind CSS dan font.

## Menambah atau mengubah soal

Semua soal ada di `data.js`, di dalam `quiz` milik setiap chapter:

```js
{
  q: { id: "Pertanyaan?", en: "Question?" },
  options: [
    { id: "Opsi A", en: "Option A" },
    { id: "Opsi B", en: "Option B" },
    { id: "Opsi C", en: "Option C" },
    { id: "Opsi D", en: "Option D" },
  ],
  answer: 0, // 0 = A, 1 = B, 2 = C, 3 = D
  why: { id: "Penjelasan.", en: "Explanation." },
}
```

Setelah mengubah soal, isi `quizVersion` di awal `data.js` dengan tanggal hari itu. Quiz yang sedang berjalan akan dimulai ulang dengan soal baru; skor terbaik tetap tersimpan.

### Mengganti banyak soal sekaligus

Siapkan satu folder berisi satu file per chapter, misalnya `ccna-1.txt` atau `juniper-1.txt`, dengan format berikut, lalu jalankan `node tools/update-quiz.js <folder> <YYYY-MM-DD>`. Tambahkan `--add` untuk menambah soal tanpa menghapus yang lama.

```
? Pertanyaan || Question
+ Opsi benar || Correct option
- Opsi salah || Wrong option
- 192.168.1.1
- Opsi salah || Wrong option
! Penjelasan || Explanation
```

Opsi yang sama di kedua bahasa cukup ditulis sekali. Script menolak soal yang tidak lengkap atau sudah pernah dipakai (menurut riwayat Git), dan mengacak posisi jawaban.

## Mengubah lab

Setiap chapter punya satu `lab` di `data.js`: `topology` berisi perangkat (`nodes`, posisi `x` 0 sampai 800) dan kabel (`links`), `configs` berisi konfigurasi per perangkat, dan `tests` berisi langkah uji. Nama `device` di `configs` harus sama dengan `name` di `nodes`. Posisi label port dan subnet dihitung otomatis.

## Progres

Progres disimpan di `localStorage` browser dengan kunci `netstudy.v1`, jadi tidak ikut berpindah ke browser atau perangkat lain.
