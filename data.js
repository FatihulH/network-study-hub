/* Network Engineering Study Hub — seluruh teks aplikasi, dwibahasa { id, en }.

   Struktur:
     quizVersion  tanggal kumpulan soal; ubah jika soal diganti
     ui       teks antarmuka
     tracks   3 jalur; tiap chapter berisi sections, verify, takeaways, lab, dan quiz
     roadmap  jadwal 30 hari

   Lab: "topology" menggambar perangkat (posisi x 0-800) dan kabelnya; "configs"
     berisi konfigurasi per perangkat dengan nama yang sama seperti di gambar.

   Menambah soal: salin satu objek di dalam "quiz".
     answer = indeks opsi yang benar (0 = A, 1 = B, 2 = C, 3 = D)
   Markup yang didukung di dalam teks: `kode` dan **tebal**. */
window.STUDY_DATA = {
  quizVersion: "2026-12-24",
  ui: {
    skip: { id: "Lewati ke konten", en: "Skip to content" },
    updateReady: { id: "Ada materi atau soal baru.", en: "New material or questions are available." },
    updateReload: { id: "Muat ulang", en: "Reload" },
    openMenu: { id: "Buka menu", en: "Open menu" },
    closeMenu: { id: "Tutup menu", en: "Close menu" },
    language: { id: "Pilih bahasa", en: "Choose language" },
    mainNav: { id: "Navigasi utama", en: "Main navigation" },
    toLight: { id: "Ganti ke mode terang", en: "Switch to light mode" },
    toDark: { id: "Ganti ke mode gelap", en: "Switch to dark mode" },
    navDashboard: { id: "Dashboard Progres", en: "Progress Dashboard" },
    navRoadmap: { id: "Roadmap 30 Hari", en: "30-Day Roadmap" },
    navTrack: { id: "Materi {name}", en: "{name} Material" },
    dashTitle: { id: "Progres belajar", en: "Learning progress" },
    dashLead: {
      id: "{chapters} chapter, {questions} soal, dan jadwal {days} hari dari CCNA sampai CCIE Enterprise. Progres tersimpan di browser ini.",
      en: "{chapters} chapters, {questions} questions, and a {days}-day plan from CCNA to CCIE Enterprise. Progress is saved in this browser.",
    },
    chapterStatus: { id: "Status chapter", en: "Chapter status" },
    overall: { id: "{pct}% selesai", en: "{pct}% complete" },
    stPassed: { id: "Lulus quiz", en: "Quiz passed" },
    stProgress: { id: "Sedang dipelajari", en: "In progress" },
    stNew: { id: "Belum mulai", en: "Not started" },
    nextUp: { id: "Langkah berikutnya", en: "Next step" },
    allDone: {
      id: "Semua chapter sudah dibaca dan semua quiz lulus.",
      en: "Every chapter is read and every quiz is passed.",
    },
    readChapter: { id: "Baca materi", en: "Read chapter" },
    startQuiz: { id: "Mulai quiz", en: "Start quiz" },
    resumeQuiz: { id: "Lanjutkan quiz", en: "Resume quiz" },
    reviewQuiz: { id: "Lihat hasil", en: "See results" },
    roadmapShort: { id: "Roadmap: {done} dari {total} hari", en: "Roadmap: {done} of {total} days" },
    roadmapDone: { id: "Semua hari sudah dicentang.", en: "Every day is checked off." },
    openRoadmap: { id: "Buka roadmap", en: "Open roadmap" },
    dayN: { id: "Hari {n}", en: "Day {n}" },
    trackProgress: { id: "Progres per jalur", en: "Progress by track" },
    trackCounts: {
      id: "{read}/{total} dibaca, {passed}/{total} quiz lulus",
      en: "{read}/{total} read, {passed}/{total} quizzes passed",
    },
    bestScores: { id: "Skor terbaik", en: "Best scores" },
    chapter: { id: "Chapter", en: "Chapter" },
    status: { id: "Status", en: "Status" },
    best: { id: "Skor terbaik", en: "Best score" },
    attempts: { id: "Percobaan", en: "Attempts" },
    noScore: { id: "Belum ada", en: "None yet" },
    reset: { id: "Hapus semua progres", en: "Clear all progress" },
    resetTitle: { id: "Hapus semua progres?", en: "Clear all progress?" },
    resetText: {
      id: "Tanda baca, skor, jawaban quiz, dan centang roadmap akan dihapus dari browser ini. Tindakan ini tidak bisa dibatalkan.",
      en: "Read marks, scores, quiz answers, and roadmap checks will be removed from this browser. This cannot be undone.",
    },
    resetOk: { id: "Hapus progres", en: "Clear progress" },
    roadmapLead: {
      id: "Satu bulan dengan porsi sekitar 3 sampai 4 jam per hari. Centang setiap hari yang selesai.",
      en: "One month at roughly 3 to 4 hours a day. Check off each day as you finish it.",
    },
    roadmapNote: {
      id: "Roadmap ini menuntaskan materi dan quiz di aplikasi dalam 30 hari. Untuk lab CCIE yang berdurasi 8 jam, lanjutkan dengan latihan lab langsung selama berbulan-bulan setelah hari ke-30.",
      en: "This roadmap completes the material and quizzes in this app in 30 days. For the 8-hour CCIE lab, continue with months of hands-on lab practice after day 30.",
    },
    daysDone: { id: "{done} dari {total} hari selesai", en: "{done} of {total} days done" },
    dayDone: { id: "Selesai", en: "Done" },
    dayOpen: { id: "Belum", en: "Not yet" },
    dayRange: { id: "Hari {from} sampai {to}", en: "Days {from} to {to}" },
    copy: { id: "Salin", en: "Copy" },
    copied: { id: "Tersalin", en: "Copied" },
    copyFailed: { id: "Gagal menyalin", en: "Copy failed" },
    verify: { id: "Verifikasi dan troubleshooting", en: "Verification and troubleshooting" },
    takeaways: { id: "Key takeaways", en: "Key takeaways" },
    command: { id: "Perintah", en: "Command" },
    lookFor: { id: "Yang diperiksa", en: "What to look for" },
    lab: { id: "Lab: topologi dan contoh konfigurasi", en: "Lab: topology and sample configuration" },
    topology: { id: "Gambar topologi", en: "Topology diagram" },
    topologyHint: {
      id: "Klik perangkat di gambar untuk melihat konfigurasinya. Garis putus-putus adalah tunnel atau link logis.",
      en: "Click a device in the diagram to see its configuration. Dashed lines are tunnels or logical links.",
    },
    sampleConfig: { id: "Contoh konfigurasi", en: "Sample configuration" },
    device: { id: "Pilih perangkat", en: "Choose a device" },
    labTest: { id: "Uji hasilnya", en: "Test it" },
    markRead: { id: "Tandai sudah dibaca", en: "Mark as read" },
    markedRead: { id: "Sudah dibaca", en: "Marked as read" },
    takeQuiz: { id: "Kerjakan quiz ({n} soal)", en: "Take the quiz ({n} questions)" },
    prev: { id: "Sebelumnya", en: "Previous" },
    next: { id: "Berikutnya", en: "Next" },
    onThisPage: { id: "Di halaman ini", en: "On this page" },
    examLead: {
      id: "Satu quiz untuk setiap chapter. Nilai lulus {pass}%. Jawaban yang belum selesai tetap tersimpan.",
      en: "One quiz for every chapter. The pass mark is {pass}%. Unfinished answers are kept.",
    },
    quizUpdated: {
      id: "Soal terakhir diperbarui {date}. Skor terbaik tetap tersimpan setiap kali soal berganti.",
      en: "Questions last updated {date}. Your best scores are kept whenever the questions change.",
    },
    answered: { id: "{n} dari {total} soal terjawab", en: "{n} of {total} questions answered" },
    backToChapter: { id: "Buka materi chapter ini", en: "Open this chapter" },
    mode: { id: "Mode quiz", en: "Quiz mode" },
    modePractice: { id: "Latihan", en: "Practice" },
    modeExam: { id: "Ujian", en: "Exam" },
    modePracticeHint: {
      id: "Penjelasan muncul begitu Anda memilih jawaban.",
      en: "The explanation appears as soon as you pick an answer.",
    },
    modeExamHint: {
      id: "Jawaban bisa diubah sampai Anda menekan Submit. Penjelasan muncul setelahnya.",
      en: "You can change answers until you submit. Explanations appear afterwards.",
    },
    modeLocked: { id: "Ulangi quiz untuk mengganti mode.", en: "Restart the quiz to change modes." },
    questionNav: { id: "Navigasi soal", en: "Question navigator" },
    questionN: { id: "Soal {n}", en: "Question {n}" },
    correct: { id: "Benar", en: "Correct" },
    wrong: { id: "Salah", en: "Incorrect" },
    chosen: { id: "Sudah dipilih", en: "Answer chosen" },
    notAnswered: { id: "Belum dijawab", en: "Not answered" },
    filter: { id: "Filter soal", en: "Filter questions" },
    filterAll: { id: "Semua soal", en: "All questions" },
    filterWrong: { id: "Soal yang salah", en: "Incorrect" },
    filterOpen: { id: "Belum dijawab", en: "Unanswered" },
    emptyWrong: { id: "Tidak ada soal yang salah.", en: "No incorrect questions." },
    emptyOpen: {
      id: "Semua soal sudah dijawab. Tekan Submit untuk melihat skor.",
      en: "Every question is answered. Submit to see your score.",
    },
    correctAnswer: { id: "Jawaban benar", en: "Correct answer" },
    yourAnswer: { id: "Jawaban Anda", en: "Your answer" },
    passed: { id: "Lulus", en: "Passed" },
    notPassed: { id: "Belum lulus", en: "Not passed yet" },
    resultLine: {
      id: "{right} dari {total} soal benar. Nilai lulus {pass}%.",
      en: "{right} of {total} correct. The pass mark is {pass}%.",
    },
    bestLine: { id: "Skor terbaik {best}%, {attempts} kali dikerjakan", en: "Best score {best}%, attempts: {attempts}" },
    scoreIs: { id: "Skor Anda {score}%", en: "Your score is {score}%" },
    retake: { id: "Ulangi quiz", en: "Retake quiz" },
    showWrong: { id: "Tinjau {n} soal yang salah", en: "Review {n} incorrect" },
    submit: { id: "Submit jawaban", en: "Submit answers" },
    restart: { id: "Ulangi dari awal", en: "Start over" },
    allExams: { id: "Semua quiz", en: "All quizzes" },
    submitTitle: { id: "Submit sekarang?", en: "Submit now?" },
    submitText: {
      id: "{n} soal belum dijawab dan akan dihitung salah.",
      en: "Unanswered questions: {n}. They will be marked incorrect.",
    },
    submitOk: { id: "Submit jawaban", en: "Submit answers" },
    restartTitle: { id: "Ulangi dari awal?", en: "Start over?" },
    restartText: {
      id: "Jawaban pada percobaan ini akan dihapus. Skor terbaik tetap tersimpan.",
      en: "Answers in this attempt will be cleared. Your best score is kept.",
    },
    cancel: { id: "Batal", en: "Cancel" },
  },
  tracks: [
    {
      id: "ccna",
      name: "CCNA",
      exam: "200-301 v1.1",
      title: { id: "CCNA: fondasi jaringan", en: "CCNA: networking foundations" },
      summary: {
        id: "Dari model OSI sampai OSPF, layanan IP, keamanan, dan otomasi dasar.",
        en: "From the OSI model to OSPF, IP services, security, and basic automation.",
      },
      note: {
        id: "Materi ini mengikuti **CCNA v1.1**, yang bisa diujikan sampai **2 Februari 2027**. Mulai **3 Februari 2027** ujian memakai **v2.0**, yang antara lain menambah OSPFv3, VRRP, storm control, RA guard, dan agentic AI. Cek exam topics resmi Cisco sebelum memilih tanggal ujian.",
        en: "This material follows **CCNA v1.1**, which can be taken until **February 2, 2027**. From **February 3, 2027** the exam uses **v2.0**, which adds OSPFv3, VRRP, storm control, RA guard, and agentic AI, among others. Check the official Cisco exam topics before you pick an exam date.",
      },
      chapters: [
        {
          id: "ccna-1",
          title: { id: "Network Fundamentals: dasar jaringan", en: "Network Fundamentals" },
          summary: {
            id: "Cara data bergerak dari aplikasi ke kabel, cara membagi alamat IPv4 dan IPv6, dan cara switch mempelajari MAC address.",
            en: "How data moves from application to wire, how to divide IPv4 and IPv6 addresses, and how a switch learns MAC addresses.",
          },
          sections: [
            {
              title: { id: "Model OSI dan TCP/IP", en: "The OSI and TCP/IP models" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Model berlapis memisahkan tugas jaringan agar setiap lapisan bisa berubah tanpa mengganggu lapisan lain. Saat mengirim, data dibungkus dari atas ke bawah (**enkapsulasi**): segment TCP dimasukkan ke packet IP, lalu ke frame Ethernet, lalu dikirim sebagai bit. Penerima membukanya dengan urutan terbalik.",
                    en: "Layered models separate networking jobs so that one layer can change without breaking another. On the way out, data is wrapped from top to bottom (**encapsulation**): a TCP segment goes into an IP packet, then into an Ethernet frame, and leaves as bits. The receiver unwraps it in reverse order.",
                  },
                },
                {
                  type: "table",
                  caption: {
                    id: "Lapisan OSI, unit data, dan perangkat yang bekerja di sana",
                    en: "OSI layers, data units, and the devices that work there",
                  },
                  head: [
                    { id: "Lapisan OSI", en: "OSI layer" },
                    { id: "TCP/IP", en: "TCP/IP" },
                    { id: "PDU", en: "PDU" },
                    { id: "Contoh", en: "Examples" },
                  ],
                  rows: [
                    [
                      { id: "7, 6, 5 Application, Presentation, Session", en: "7, 6, 5 Application, Presentation, Session" },
                      { id: "Application", en: "Application" },
                      { id: "Data", en: "Data" },
                      { id: "HTTP, DNS, SSH, TLS", en: "HTTP, DNS, SSH, TLS" },
                    ],
                    [
                      { id: "4 Transport", en: "4 Transport" },
                      { id: "Transport", en: "Transport" },
                      { id: "Segment (TCP), Datagram (UDP)", en: "Segment (TCP), Datagram (UDP)" },
                      { id: "Port 443, port 53", en: "Port 443, port 53" },
                    ],
                    [
                      { id: "3 Network", en: "3 Network" },
                      { id: "Internet", en: "Internet" },
                      { id: "Packet", en: "Packet" },
                      { id: "IPv4, IPv6, ICMP, router", en: "IPv4, IPv6, ICMP, router" },
                    ],
                    [
                      { id: "2 Data Link", en: "2 Data Link" },
                      { id: "Network Access", en: "Network Access" },
                      { id: "Frame", en: "Frame" },
                      { id: "Ethernet, 802.1Q, switch", en: "Ethernet, 802.1Q, switch" },
                    ],
                    [
                      { id: "1 Physical", en: "1 Physical" },
                      { id: "Network Access", en: "Network Access" },
                      { id: "Bit", en: "Bit" },
                      { id: "UTP, fiber, radio", en: "UTP, fiber, radio" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**TCP** membangun koneksi dengan three-way handshake (SYN, SYN-ACK, ACK), mengurutkan segment, mengirim ulang data yang hilang, dan mengatur laju dengan window. **UDP** mengirim tanpa koneksi dan tanpa jaminan, sehingga cocok untuk suara, video, dan DNS yang mengutamakan latency rendah.",
                    en: "**TCP** builds a connection with a three-way handshake (SYN, SYN-ACK, ACK), orders segments, retransmits lost data, and controls the rate with a window. **UDP** sends with no connection and no guarantee, which suits voice, video, and DNS, where low latency matters more.",
                  },
                },
              ],
            },
            {
              title: { id: "Kabel dan interface", en: "Cabling and interfaces" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Media yang umum di jaringan enterprise", en: "Common media in enterprise networks" },
                  head: [
                    { id: "Media", en: "Media" },
                    { id: "Jarak maksimum umum", en: "Typical maximum distance" },
                    { id: "Kapan dipakai", en: "When to use it" },
                  ],
                  rows: [
                    [
                      { id: "Cat5e UTP", en: "Cat5e UTP" },
                      { id: "100 m (1 Gbps)", en: "100 m (1 Gbps)" },
                      { id: "Akses ke endpoint", en: "Access to endpoints" },
                    ],
                    [
                      { id: "Cat6A UTP", en: "Cat6A UTP" },
                      { id: "100 m (10 Gbps)", en: "100 m (10 Gbps)" },
                      { id: "Access point dan server", en: "Access points and servers" },
                    ],
                    [
                      { id: "Multimode OM4", en: "Multimode OM4" },
                      { id: "400 m (10GBASE-SR)", en: "400 m (10GBASE-SR)" },
                      { id: "Dalam gedung atau data center", en: "Inside a building or data center" },
                    ],
                    [
                      { id: "Single-mode OS2", en: "Single-mode OS2" },
                      { id: "10 km (10GBASE-LR)", en: "10 km (10GBASE-LR)" },
                      { id: "Antar gedung", en: "Between buildings" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Kabel **straight-through** menghubungkan perangkat yang berbeda jenis (host ke switch), sedangkan **crossover** menghubungkan jenis yang sama. Auto-MDIX pada switch modern mengatasi perbedaan ini secara otomatis. **Duplex mismatch** biasanya terlihat sebagai late collision di sisi half-duplex dan FCS error di sisi full-duplex.",
                    en: "A **straight-through** cable connects unlike devices (host to switch), while a **crossover** connects like devices. Auto-MDIX on modern switches handles the difference automatically. A **duplex mismatch** usually shows up as late collisions on the half-duplex side and FCS errors on the full-duplex side.",
                  },
                },
              ],
            },
            {
              title: { id: "Subnetting IPv4", en: "IPv4 subnetting" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Prefix length menentukan jumlah bit network. Sisa bit dipakai untuk host, sehingga jumlah host yang bisa dipakai adalah 2^h - 2 (network dan broadcast tidak dipakai). Cara cepat mencari subnet: hitung **block size** = 256 dikurangi nilai mask pada oktet yang menarik, lalu cari kelipatan terdekat di bawah alamat host.",
                    en: "The prefix length sets the number of network bits. The remaining bits are for hosts, so usable hosts equal 2^h - 2 (the network and broadcast addresses are excluded). To find a subnet quickly, compute the **block size** = 256 minus the mask value in the interesting octet, then find the nearest multiple at or below the host address.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Prefix yang paling sering keluar", en: "The prefixes you will see most often" },
                  head: [
                    { id: "Prefix", en: "Prefix" },
                    { id: "Subnet mask", en: "Subnet mask" },
                    { id: "Block size", en: "Block size" },
                    { id: "Host terpakai", en: "Usable hosts" },
                  ],
                  rows: [
                    [
                      { id: "/24", en: "/24" },
                      { id: "255.255.255.0", en: "255.255.255.0" },
                      { id: "256", en: "256" },
                      { id: "254", en: "254" },
                    ],
                    [
                      { id: "/25", en: "/25" },
                      { id: "255.255.255.128", en: "255.255.255.128" },
                      { id: "128", en: "128" },
                      { id: "126", en: "126" },
                    ],
                    [
                      { id: "/26", en: "/26" },
                      { id: "255.255.255.192", en: "255.255.255.192" },
                      { id: "64", en: "64" },
                      { id: "62", en: "62" },
                    ],
                    [
                      { id: "/27", en: "/27" },
                      { id: "255.255.255.224", en: "255.255.255.224" },
                      { id: "32", en: "32" },
                      { id: "30", en: "30" },
                    ],
                    [
                      { id: "/28", en: "/28" },
                      { id: "255.255.255.240", en: "255.255.255.240" },
                      { id: "16", en: "16" },
                      { id: "14", en: "14" },
                    ],
                    [
                      { id: "/29", en: "/29" },
                      { id: "255.255.255.248", en: "255.255.255.248" },
                      { id: "8", en: "8" },
                      { id: "6", en: "6" },
                    ],
                    [
                      { id: "/30", en: "/30" },
                      { id: "255.255.255.252", en: "255.255.255.252" },
                      { id: "4", en: "4" },
                      { id: "2", en: "2" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Contoh: `172.16.45.200/27`. Block size 32, kelipatannya 0, 32, 64, ..., 192, 224. Alamat 200 berada di subnet `172.16.45.192/27`, dengan host `.193` sampai `.222` dan broadcast `.223`.",
                    en: "Example: `172.16.45.200/27`. The block size is 32, with multiples 0, 32, 64, ..., 192, 224. Address 200 falls in subnet `172.16.45.192/27`, with hosts `.193` to `.222` and broadcast `.223`.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "**VLSM (Variable Length Subnet Mask)** berarti memakai ukuran subnet yang berbeda di satu jaringan, agar alamat tidak terbuang. Caranya: urutkan kebutuhan dari yang **terbesar**, pilih prefix terkecil yang cukup, lalu mulai subnet berikutnya tepat setelah subnet sebelumnya.",
                    en: "**VLSM (Variable Length Subnet Mask)** means using different subnet sizes in one network so that addresses are not wasted. Sort the needs from **largest** to smallest, pick the smallest prefix that fits, then start the next subnet right after the previous one.",
                  },
                },
                {
                  type: "table",
                  caption: {
                    id: "Contoh VLSM: 192.168.10.0/24 untuk 4 departemen dan 1 link WAN",
                    en: "VLSM example: 192.168.10.0/24 for 4 departments and 1 WAN link",
                  },
                  head: [
                    { id: "Kebutuhan", en: "Need" },
                    { id: "Prefix", en: "Prefix" },
                    { id: "Subnet", en: "Subnet" },
                    { id: "Host terpakai", en: "Usable hosts" },
                  ],
                  rows: [
                    [
                      { id: "Sales, 100 host", en: "Sales, 100 hosts" },
                      { id: "/25", en: "/25" },
                      { id: "192.168.10.0", en: "192.168.10.0" },
                      { id: ".1 - .126", en: ".1 - .126" },
                    ],
                    [
                      { id: "Engineering, 50 host", en: "Engineering, 50 hosts" },
                      { id: "/26", en: "/26" },
                      { id: "192.168.10.128", en: "192.168.10.128" },
                      { id: ".129 - .190", en: ".129 - .190" },
                    ],
                    [
                      { id: "Finance, 25 host", en: "Finance, 25 hosts" },
                      { id: "/27", en: "/27" },
                      { id: "192.168.10.192", en: "192.168.10.192" },
                      { id: ".193 - .222", en: ".193 - .222" },
                    ],
                    [
                      { id: "HR, 10 host", en: "HR, 10 hosts" },
                      { id: "/28", en: "/28" },
                      { id: "192.168.10.224", en: "192.168.10.224" },
                      { id: ".225 - .238", en: ".225 - .238" },
                    ],
                    [
                      { id: "Link WAN, 2 host", en: "WAN link, 2 hosts" },
                      { id: "/30", en: "/30" },
                      { id: "192.168.10.240", en: "192.168.10.240" },
                      { id: ".241 - .242", en: ".241 - .242" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Sisa 192.168.10.244 sampai .255 masih bebas untuk link lain. Mengurutkan dari yang terbesar menjaga setiap subnet mulai di kelipatan block size-nya. Jika dimulai dari yang kecil, subnet besar bisa jatuh di alamat yang tidak valid.",
                    en: "Addresses 192.168.10.244 to .255 stay free for other links. Going from largest to smallest keeps every subnet on a multiple of its block size. Starting with the small ones can push a large subnet onto an invalid boundary.",
                  },
                },
              ],
            },
            {
              title: { id: "IPv6", en: "IPv6" },
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      id: "**Global unicast** (`2000::/3`) dapat dirutekan di internet; prefix LAN standar adalah /64.",
                      en: "**Global unicast** (`2000::/3`) is routable on the internet; the standard LAN prefix is /64.",
                    },
                    {
                      id: "**Unique local** (`fc00::/7`) untuk pemakaian internal, mirip alamat private RFC 1918.",
                      en: "**Unique local** (`fc00::/7`) is for internal use, similar to RFC 1918 private addresses.",
                    },
                    {
                      id: "**Link-local** (`fe80::/10`) wajib ada di setiap interface IPv6 dan hanya berlaku di satu link.",
                      en: "**Link-local** (`fe80::/10`) exists on every IPv6 interface and is valid on one link only.",
                    },
                    {
                      id: "**Multicast** (`ff00::/8`) menggantikan broadcast. `ff02::1` berarti semua node, `ff02::2` semua router.",
                      en: "**Multicast** (`ff00::/8`) replaces broadcast. `ff02::1` means all nodes, `ff02::2` all routers.",
                    },
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**Modified EUI-64** membentuk interface ID 64-bit dari MAC 48-bit: sisipkan `fffe` di tengah lalu balik bit ke-7 pada byte pertama. MAC `0050.56ab.1234` menjadi `0250:56ff:feab:1234`.",
                    en: "**Modified EUI-64** builds a 64-bit interface ID from a 48-bit MAC: insert `fffe` in the middle, then flip the 7th bit of the first byte. MAC `0050.56ab.1234` becomes `0250:56ff:feab:1234`.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Interface dual-stack pada router", en: "Dual-stack interface on a router" },
                  code: [
                    "R1(config)# ipv6 unicast-routing",
                    "R1(config)# interface GigabitEthernet0/0/0",
                    "R1(config-if)# description LAN Floor-1",
                    "R1(config-if)# ip address 172.16.45.193 255.255.255.224",
                    "R1(config-if)# ipv6 address 2001:db8:45:1::1/64",
                    "R1(config-if)# ipv6 address fe80::1 link-local",
                    "R1(config-if)# no shutdown",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Switching dan MAC learning", en: "Switching and MAC learning" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Switch membaca **source MAC** untuk belajar dan **destination MAC** untuk meneruskan. Jika tujuan ada di tabel, frame dikirim hanya ke port itu. Jika tujuan tidak dikenal, atau berupa broadcast, frame dikirim ke semua port di VLAN yang sama kecuali port asalnya (**flooding**). Entri dinamis dihapus setelah 300 detik tanpa aktivitas.",
                    en: "A switch reads the **source MAC** to learn and the **destination MAC** to forward. If the destination is in the table, the frame goes out that port only. If the destination is unknown, or is a broadcast, the frame goes out every port in the same VLAN except the one it arrived on (**flooding**). Dynamic entries are removed after 300 idle seconds.",
                  },
                },
                {
                  type: "code",
                  lang: "out",
                  title: { id: "Membaca tabel MAC", en: "Reading the MAC table" },
                  code: [
                    "SW1# show mac address-table dynamic",
                    "          Mac Address Table",
                    "-------------------------------------------",
                    "Vlan    Mac Address       Type        Ports",
                    "----    -----------       --------    -----",
                    "  10    0050.56ab.1234    DYNAMIC     Gi1/0/5",
                    "  10    0050.56ab.9f01    DYNAMIC     Gi1/0/8",
                    "  20    00a1.b2c3.d4e5    DYNAMIC     Gi1/0/24",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show ip interface brief",
              note: {
                id: "Status line dan protocol setiap interface. \"administratively down\" berarti interface belum diberi `no shutdown`.",
                en: "Line and protocol status for each interface. \"administratively down\" means it still needs `no shutdown`.",
              },
            },
            {
              cmd: "show interfaces Gi1/0/5",
              note: {
                id: "Duplex, speed, CRC, input error, dan late collision.",
                en: "Duplex, speed, CRC, input errors, and late collisions.",
              },
            },
            {
              cmd: "show mac address-table address 0050.56ab.1234",
              note: { id: "Port tempat sebuah host terhubung.", en: "The port where a host is connected." },
            },
            {
              cmd: "show ip arp",
              note: {
                id: "Pasangan IPv4 ke MAC yang sudah dipelajari router.",
                en: "The IPv4-to-MAC pairs the router has learned.",
              },
            },
            {
              cmd: "show ipv6 neighbors",
              note: {
                id: "Padanan ARP untuk IPv6, hasil dari Neighbor Discovery.",
                en: "The IPv6 counterpart of ARP, built by Neighbor Discovery.",
              },
            },
          ],
          takeaways: [
            {
              id: "Switch belajar dari source MAC dan meneruskan berdasarkan destination MAC.",
              en: "A switch learns from the source MAC and forwards by the destination MAC.",
            },
            {
              id: "Block size = 256 dikurangi nilai mask; host terpakai = 2^h - 2.",
              en: "Block size = 256 minus the mask value; usable hosts = 2^h - 2.",
            },
            {
              id: "MAC address berubah di setiap hop router, sedangkan IP address sumber dan tujuan tetap sama tanpa NAT.",
              en: "MAC addresses change at every router hop, while source and destination IP addresses stay the same without NAT.",
            },
            {
              id: "Setiap interface IPv6 punya link-local, dan routing protocol memakainya sebagai next hop.",
              en: "Every IPv6 interface has a link-local address, and routing protocols use it as the next hop.",
            },
            {
              id: "Late collision dan FCS error yang muncul bersama biasanya menandakan duplex mismatch.",
              en: "Late collisions and FCS errors together usually point to a duplex mismatch.",
            },
          ],
          lab: {
            title: { id: "Dua subnet dual-stack dengan satu router", en: "Two dual-stack subnets on one router" },
            goal: {
              id: "PC1 dan PC2 berada di satu subnet dan bertukar frame lewat SW1. Untuk mencapai SRV1, keduanya harus melewati R1. Amati MAC address di SW1 dan perubahan header Ethernet di R1.",
              en: "PC1 and PC2 share a subnet and exchange frames through SW1. To reach SRV1 they must go through R1. Watch the MAC addresses on SW1 and the Ethernet header change at R1.",
            },
            topology: {
              height: 330,
              nodes: [
                {
                  name: "PC1",
                  type: "pc",
                  x: 90,
                  y: 70,
                  notes: ["172.16.45.194/27"],
                },
                {
                  name: "PC2",
                  type: "pc",
                  x: 90,
                  y: 260,
                  notes: ["172.16.45.195/27"],
                },
                {
                  name: "SW1",
                  type: "switch",
                  x: 300,
                  y: 165,
                  notes: ["VLAN 1: .222"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 495,
                  y: 165,
                  notes: [],
                },
                {
                  name: "SRV1",
                  type: "server",
                  x: 705,
                  y: 165,
                  notes: ["172.16.45.226/28"],
                },
              ],
              links: [
                {
                  a: "PC1",
                  b: "SW1",
                  bPort: "Gi1/0/1",
                },
                {
                  a: "PC2",
                  b: "SW1",
                  bPort: "Gi1/0/2",
                },
                {
                  a: "SW1",
                  b: "R1",
                  aPort: "Gi1/0/24",
                  bPort: "Gi0/0/0",
                },
                {
                  a: "R1",
                  b: "SRV1",
                  aPort: "Gi0/0/1",
                  net: ".224/28",
                },
              ],
              zones: [
                {
                  x: 10,
                  y: 10,
                  w: 380,
                  h: 310,
                  label: { id: "172.16.45.192/27 dan 2001:db8:45:1::/64", en: "172.16.45.192/27 and 2001:db8:45:1::/64" },
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "ipv6 unicast-routing",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description LAN-A to SW1",
                  " ip address 172.16.45.193 255.255.255.224",
                  " ipv6 address FE80::1 link-local",
                  " ipv6 address 2001:DB8:45:1::1/64",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description LAN-B to SRV1",
                  " ip address 172.16.45.225 255.255.255.240",
                  " ipv6 address FE80::1 link-local",
                  " ipv6 address 2001:DB8:45:2::1/64",
                  " no shutdown",
                ].join('\n'),
              },
              {
                device: "SW1",
                code: [
                  "hostname SW1",
                  "!",
                  "interface GigabitEthernet1/0/1",
                  " description PC1",
                  " switchport mode access",
                  " spanning-tree portfast",
                  "!",
                  "interface GigabitEthernet1/0/2",
                  " description PC2",
                  " switchport mode access",
                  " spanning-tree portfast",
                  "!",
                  "interface GigabitEthernet1/0/24",
                  " description Uplink to R1",
                  " switchport mode access",
                  "!",
                  "interface Vlan1",
                  " ip address 172.16.45.222 255.255.255.224",
                  " no shutdown",
                  "!",
                  "ip default-gateway 172.16.45.193",
                ].join('\n'),
              },
              {
                device: "PC1",
                title: { id: "Pengaturan IP di PC1", en: "IP settings on PC1" },
                lang: "out",
                code: [
                  "IPv4 address     172.16.45.194",
                  "Subnet mask      255.255.255.224",
                  "IPv4 gateway     172.16.45.193",
                  "IPv6 address     2001:db8:45:1::194/64",
                  "IPv6 gateway     fe80::1",
                ].join('\n'),
              },
              {
                device: "PC2",
                title: { id: "Pengaturan IP di PC2", en: "IP settings on PC2" },
                lang: "out",
                code: [
                  "IPv4 address     172.16.45.195",
                  "Subnet mask      255.255.255.224",
                  "IPv4 gateway     172.16.45.193",
                  "IPv6 address     2001:db8:45:1::195/64",
                  "IPv6 gateway     fe80::1",
                ].join('\n'),
              },
              {
                device: "SRV1",
                title: { id: "Pengaturan IP di SRV1", en: "IP settings on SRV1" },
                lang: "out",
                code: [
                  "IPv4 address     172.16.45.226",
                  "Subnet mask      255.255.255.240",
                  "IPv4 gateway     172.16.45.225",
                  "IPv6 address     2001:db8:45:2::226/64",
                  "IPv6 gateway     fe80::1",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "Ping dari PC1 ke PC2, lalu jalankan `show mac address-table dynamic` di SW1. Kedua MAC harus muncul di Gi1/0/1 dan Gi1/0/2.",
                en: "Ping from PC1 to PC2, then run `show mac address-table dynamic` on SW1. Both MACs should appear on Gi1/0/1 and Gi1/0/2.",
              },
              {
                id: "Ping dari PC1 ke 172.16.45.226. Tabel ARP di PC1 hanya berisi MAC milik R1, bukan MAC SRV1.",
                en: "Ping from PC1 to 172.16.45.226. PC1's ARP table holds only R1's MAC, not SRV1's.",
              },
              {
                id: "Ganti IP PC1 menjadi 172.16.45.230 dengan mask yang sama lalu ping gateway. Jelaskan mengapa ping gagal.",
                en: "Change PC1's IP to 172.16.45.230 with the same mask and ping the gateway. Explain why it fails.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Host memiliki alamat 192.168.10.77/28. Apa alamat broadcast subnetnya?",
                en: "A host has the address 192.168.10.77/28. What is the broadcast address of its subnet?",
              },
              options: [
                { id: "192.168.10.95", en: "192.168.10.95" },
                { id: "192.168.10.79", en: "192.168.10.79" },
                { id: "192.168.10.80", en: "192.168.10.80" },
                { id: "192.168.10.78", en: "192.168.10.78" },
              ],
              answer: 1,
              why: {
                id: "Prefix /28 memberi block size 16, sehingga subnetnya adalah 192.168.10.64. Subnet berikutnya mulai di .80, jadi broadcast adalah .79.",
                en: "A /28 gives a block size of 16, so the subnet is 192.168.10.64. The next subnet starts at .80, which makes .79 the broadcast.",
              },
            },
            {
              q: {
                id: "Berapa prefix terkecil (paling hemat alamat) yang dapat menampung 50 host?",
                en: "Which prefix fits 50 hosts while wasting the fewest addresses?",
              },
              options: [
                { id: "/25", en: "/25" },
                { id: "/28", en: "/28" },
                { id: "/26", en: "/26" },
                { id: "/27", en: "/27" },
              ],
              answer: 2,
              why: {
                id: "/26 menyediakan 62 host terpakai. /27 hanya 30, sehingga tidak cukup, dan /25 memberi 126 yang terlalu boros.",
                en: "A /26 provides 62 usable hosts. A /27 gives only 30, which is not enough, and a /25 gives 126, which wastes addresses.",
              },
            },
            {
              q: {
                id: "Switch menerima frame dengan destination MAC yang tidak ada di tabelnya. Apa yang dilakukan switch?",
                en: "A switch receives a frame whose destination MAC is not in its table. What does it do?",
              },
              options: [
                {
                  id: "Mengirim frame ke semua port di VLAN itu kecuali port asal",
                  en: "Sends the frame out all ports in that VLAN except the ingress port",
                },
                {
                  id: "Menahan frame di buffer sampai MAC dipelajari",
                  en: "Holds the frame in a buffer until the MAC is learned",
                },
                {
                  id: "Mengirim ARP request untuk mencari port tujuan",
                  en: "Sends an ARP request to find the destination port",
                },
                {
                  id: "Membuang frame dan mengirim ICMP unreachable ke pengirim",
                  en: "Drops the frame and sends ICMP unreachable to the sender",
                },
              ],
              answer: 0,
              why: {
                id: "Ini disebut unknown unicast flooding. Switch Layer 2 tidak mengirim ARP atau ICMP atas nama host.",
                en: "This is unknown unicast flooding. A Layer 2 switch does not send ARP or ICMP on behalf of hosts.",
              },
            },
            {
              q: {
                id: "Field apa pada frame yang dipakai switch untuk mengisi tabel MAC?",
                en: "Which frame field does a switch use to populate its MAC table?",
              },
              options: [
                { id: "Destination MAC address", en: "Destination MAC address" },
                { id: "Source MAC address", en: "Source MAC address" },
                { id: "Frame Check Sequence", en: "Frame Check Sequence" },
                { id: "EtherType", en: "EtherType" },
              ],
              answer: 1,
              why: {
                id: "Switch mencatat source MAC beserta port masuk dan VLAN. Destination MAC hanya dipakai untuk keputusan meneruskan.",
                en: "The switch records the source MAC with the ingress port and VLAN. The destination MAC is used only for the forwarding decision.",
              },
            },
            {
              q: {
                id: "PDU pada lapisan Transport untuk TCP disebut apa?",
                en: "What is the Transport layer PDU for TCP called?",
              },
              options: [
                { id: "Frame", en: "Frame" },
                { id: "Bit", en: "Bit" },
                { id: "Segment", en: "Segment" },
                { id: "Packet", en: "Packet" },
              ],
              answer: 2,
              why: {
                id: "TCP membentuk segment. Packet ada di lapisan Network dan frame di lapisan Data Link.",
                en: "TCP produces segments. Packets belong to the Network layer and frames to the Data Link layer.",
              },
            },
            {
              q: {
                id: "Urutan apa yang benar untuk membuka koneksi TCP?",
                en: "What is the correct order for opening a TCP connection?",
              },
              options: [
                { id: "SYN, ACK, SYN-ACK", en: "SYN, ACK, SYN-ACK" },
                { id: "ACK, SYN, SYN-ACK", en: "ACK, SYN, SYN-ACK" },
                { id: "SYN, FIN, ACK", en: "SYN, FIN, ACK" },
                { id: "SYN, SYN-ACK, ACK", en: "SYN, SYN-ACK, ACK" },
              ],
              answer: 3,
              why: {
                id: "Klien mengirim SYN, server membalas SYN-ACK, dan klien menutup handshake dengan ACK. FIN dipakai untuk mengakhiri koneksi.",
                en: "The client sends SYN, the server replies SYN-ACK, and the client completes the handshake with ACK. FIN is used to close a connection.",
              },
            },
            {
              q: {
                id: "Sebuah link menunjukkan late collision di satu sisi dan FCS error di sisi lain. Apa penyebab yang paling mungkin?",
                en: "A link shows late collisions on one side and FCS errors on the other. What is the most likely cause?",
              },
              options: [
                { id: "Duplex mismatch", en: "Duplex mismatch" },
                { id: "Speed mismatch", en: "Speed mismatch" },
                { id: "Native VLAN mismatch", en: "Native VLAN mismatch" },
                { id: "IP address ganda", en: "Duplicate IP address" },
              ],
              answer: 0,
              why: {
                id: "Sisi half-duplex menganggap frame yang datang sebagai collision, sedangkan sisi full-duplex menerima frame terpotong. Pada speed mismatch, link biasanya tidak naik sama sekali.",
                en: "The half-duplex side treats incoming frames as collisions while the full-duplex side receives truncated frames. With a speed mismatch the link usually does not come up at all.",
              },
            },
            {
              q: {
                id: "Apa hasil modified EUI-64 dari MAC 0050.56ab.1234?",
                en: "What is the modified EUI-64 result for MAC 0050.56ab.1234?",
              },
              options: [
                { id: "0250:56ff:feab:1234", en: "0250:56ff:feab:1234" },
                { id: "0250:56ab:fffe:1234", en: "0250:56ab:fffe:1234" },
                { id: "0050:56fe:ffab:1234", en: "0050:56fe:ffab:1234" },
                { id: "0050:56ff:feab:1234", en: "0050:56ff:feab:1234" },
              ],
              answer: 0,
              why: {
                id: "Sisipkan fffe di tengah MAC lalu balik bit ke-7 pada byte pertama, sehingga 00 menjadi 02.",
                en: "Insert fffe in the middle of the MAC, then flip the 7th bit of the first byte, which turns 00 into 02.",
              },
            },
            {
              q: { id: "Jenis alamat IPv6 apa yang diawali fe80::/10?", en: "Which IPv6 address type starts with fe80::/10?" },
              options: [
                { id: "Multicast", en: "Multicast" },
                { id: "Unique local", en: "Unique local" },
                { id: "Global unicast", en: "Global unicast" },
                { id: "Link-local", en: "Link-local" },
              ],
              answer: 3,
              why: {
                id: "fe80::/10 adalah link-local dan tidak pernah diteruskan router. Unique local memakai fc00::/7 dan multicast memakai ff00::/8.",
                en: "fe80::/10 is link-local and is never forwarded by routers. Unique local uses fc00::/7 and multicast uses ff00::/8.",
              },
            },
            {
              q: {
                id: "Bentuk paling ringkas yang benar untuk 2001:0db8:0000:0000:0a00:0000:0000:0001 adalah?",
                en: "What is the correct shortest form of 2001:0db8:0000:0000:0a00:0000:0000:0001?",
              },
              options: [
                { id: "2001:db8::a00::1", en: "2001:db8::a00::1" },
                { id: "2001:db8::a00:0:0:1", en: "2001:db8::a00:0:0:1" },
                { id: "2001:db8::a:0:0:1", en: "2001:db8::a:0:0:1" },
                { id: "2001:db8:0:a00::1", en: "2001:db8:0:a00::1" },
              ],
              answer: 1,
              why: {
                id: "Tanda :: hanya boleh dipakai sekali. Nol di depan boleh dihapus, tetapi nol di belakang pada 0a00 harus tetap ada. Jika ada dua deret sama panjang, yang pertama diringkas.",
                en: "The :: may appear only once. Leading zeros can go, but the trailing zeros in 0a00 must stay. When two runs are equally long, the first is compressed.",
              },
            },
            {
              q: {
                id: "Paket melewati router dari LAN A ke LAN B tanpa NAT. Apa yang berubah?",
                en: "A packet crosses a router from LAN A to LAN B without NAT. What changes?",
              },
              options: [
                { id: "Source dan destination IP address", en: "Source and destination IP addresses" },
                { id: "Source dan destination port TCP", en: "Source and destination TCP ports" },
                { id: "Hanya destination IP address", en: "Only the destination IP address" },
                { id: "Source dan destination MAC address", en: "Source and destination MAC addresses" },
              ],
              answer: 3,
              why: {
                id: "Router membuat frame Layer 2 baru untuk setiap link, jadi kedua MAC berganti. IP dan port tetap, sementara TTL berkurang satu.",
                en: "A router builds a new Layer 2 frame for each link, so both MAC addresses change. IP addresses and ports stay, while the TTL drops by one.",
              },
            },
            {
              q: {
                id: "Protokol apa yang menerjemahkan IPv4 next hop menjadi MAC address?",
                en: "Which protocol resolves an IPv4 next hop to a MAC address?",
              },
              options: [
                { id: "DHCP", en: "DHCP" },
                { id: "ARP", en: "ARP" },
                { id: "DNS", en: "DNS" },
                { id: "NDP", en: "NDP" },
              ],
              answer: 1,
              why: {
                id: "ARP mengirim broadcast untuk mencari MAC dari sebuah IPv4 di link yang sama. NDP mengerjakan tugas serupa untuk IPv6.",
                en: "ARP broadcasts to find the MAC of an IPv4 address on the same link. NDP does the equivalent job for IPv6.",
              },
            },
            {
              q: {
                id: "Tautan sejauh 7 km antar gedung dengan 10 Gbps paling tepat memakai media apa?",
                en: "Which medium best suits a 7 km, 10 Gbps link between buildings?",
              },
              options: [
                { id: "Cat5e UTP", en: "Cat5e UTP" },
                { id: "Cat6A UTP", en: "Cat6A UTP" },
                { id: "Single-mode fiber", en: "Single-mode fiber" },
                { id: "Multimode fiber OM4", en: "Multimode fiber OM4" },
              ],
              answer: 2,
              why: {
                id: "Single-mode dengan 10GBASE-LR mencapai sekitar 10 km. Multimode terbatas pada ratusan meter dan UTP pada 100 meter.",
                en: "Single-mode with 10GBASE-LR reaches about 10 km. Multimode is limited to hundreds of meters and UTP to 100 meters.",
              },
            },
            {
              q: {
                id: "Alamat mana yang termasuk rentang private RFC 1918?",
                en: "Which address is in an RFC 1918 private range?",
              },
              options: [
                { id: "11.0.0.5", en: "11.0.0.5" },
                { id: "192.169.1.5", en: "192.169.1.5" },
                { id: "172.32.10.5", en: "172.32.10.5" },
                { id: "172.31.200.5", en: "172.31.200.5" },
              ],
              answer: 3,
              why: {
                id: "Rentang private adalah 10.0.0.0/8, 172.16.0.0/12 (172.16 sampai 172.31), dan 192.168.0.0/16.",
                en: "The private ranges are 10.0.0.0/8, 172.16.0.0/12 (172.16 to 172.31), and 192.168.0.0/16.",
              },
            },
            {
              q: {
                id: "Berapa subnet /27 yang bisa dibuat dari satu jaringan /24?",
                en: "How many /27 subnets fit in one /24 network?",
              },
              options: [
                { id: "16", en: "16" },
                { id: "6", en: "6" },
                { id: "8", en: "8" },
                { id: "4", en: "4" },
              ],
              answer: 2,
              why: {
                id: "Tiga bit dipinjam (27 dikurangi 24), sehingga 2^3 = 8 subnet dengan masing-masing 30 host.",
                en: "Three bits are borrowed (27 minus 24), giving 2^3 = 8 subnets with 30 hosts each.",
              },
            },
            {
              q: {
                id: "Berapa lama entri MAC dinamis bertahan secara default pada switch Catalyst tanpa trafik?",
                en: "By default, how long does an idle dynamic MAC entry stay on a Catalyst switch?",
              },
              options: [
                { id: "1800 detik", en: "1800 seconds" },
                { id: "300 detik", en: "300 seconds" },
                { id: "14400 detik", en: "14400 seconds" },
                { id: "60 detik", en: "60 seconds" },
              ],
              answer: 1,
              why: {
                id: "Aging time default adalah 300 detik dan diperbarui setiap kali frame dari MAC itu datang. Nilai 14400 detik (4 jam) adalah timeout ARP di IOS.",
                en: "The default aging time is 300 seconds and is refreshed by each frame from that MAC. The 14400-second (4-hour) value is the IOS ARP timeout.",
              },
            },
            {
              q: { id: "Aplikasi mana yang paling diuntungkan oleh UDP?", en: "Which application benefits most from UDP?" },
              options: [
                { id: "Transfer file dengan SCP", en: "File transfer with SCP" },
                { id: "Sesi login SSH", en: "An SSH login session" },
                { id: "Halaman web melalui HTTP/2", en: "Web pages over HTTP/2" },
                { id: "Panggilan suara real-time", en: "Real-time voice calls" },
              ],
              answer: 3,
              why: {
                id: "Pada suara, paket yang datang terlambat sudah tidak berguna, jadi pengiriman ulang tidak membantu. SCP, SSH, dan HTTP/2 membutuhkan pengiriman andal dari TCP.",
                en: "In voice, a late packet is already useless, so retransmission does not help. SCP, SSH, and HTTP/2 need TCP's reliable delivery.",
              },
            },
            {
              q: {
                id: "Mengapa link point-to-point IPv4 sering memakai /30?",
                en: "Why do IPv4 point-to-point links often use a /30?",
              },
              options: [
                { id: "Menyediakan tepat dua host terpakai", en: "It provides exactly two usable hosts" },
                { id: "Mengaktifkan full-duplex otomatis", en: "It enables full duplex automatically" },
                { id: "Mencegah terjadinya routing loop", en: "It prevents routing loops" },
                { id: "Mempercepat proses ARP pada link", en: "It speeds up ARP on the link" },
              ],
              answer: 0,
              why: {
                id: "/30 memiliki 4 alamat dengan 2 yang terpakai, pas untuk dua ujung link. /31 (RFC 3021) lebih hemat lagi dan juga didukung.",
                en: "A /30 has 4 addresses with 2 usable, an exact fit for two link ends. A /31 (RFC 3021) saves even more and is also supported.",
              },
            },
            {
              q: {
                id: "Output menunjukkan \"GigabitEthernet0/1 is administratively down, line protocol is down\". Apa perbaikannya?",
                en: "The output shows \"GigabitEthernet0/1 is administratively down, line protocol is down\". What is the fix?",
              },
              options: [
                { id: "Jalankan no shutdown pada interface", en: "Issue no shutdown on the interface" },
                { id: "Samakan pengaturan duplex", en: "Match the duplex settings" },
                { id: "Ganti kabel yang rusak", en: "Replace the faulty cable" },
                { id: "Hapus tabel MAC address", en: "Clear the MAC address table" },
              ],
              answer: 0,
              why: {
                id: "\"Administratively down\" berarti interface dimatikan lewat konfigurasi. Masalah kabel akan tampil sebagai \"down, line protocol is down\".",
                en: "\"Administratively down\" means the interface was disabled in configuration. A cable fault would show as \"down, line protocol is down\".",
              },
            },
            {
              q: {
                id: "Topologi data center mana yang menghubungkan setiap leaf ke semua spine?",
                en: "Which data center topology connects every leaf to every spine?",
              },
              options: [
                { id: "Three-tier", en: "Three-tier" },
                { id: "Collapsed core", en: "Collapsed core" },
                { id: "Spine-leaf", en: "Spine-leaf" },
                { id: "Hub-and-spoke", en: "Hub-and-spoke" },
              ],
              answer: 2,
              why: {
                id: "Pada spine-leaf, jarak antar leaf selalu sama yaitu satu spine, sehingga latency mudah diprediksi.",
                en: "In spine-leaf, any leaf reaches any other through one spine, so latency is predictable.",
              },
            },
          ],
        },
        {
          id: "ccna-2",
          title: {
            id: "Network Access: VLAN, trunk, STP, dan wireless",
            en: "Network Access: VLANs, trunks, STP, and wireless",
          },
          summary: {
            id: "Memisahkan LAN secara logis, menggabungkan link, mencegah loop, dan menghubungkan klien nirkabel.",
            en: "Splitting a LAN logically, bundling links, preventing loops, and connecting wireless clients.",
          },
          sections: [
            {
              title: { id: "VLAN dan trunk 802.1Q", en: "VLANs and 802.1Q trunks" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**VLAN** membagi satu switch menjadi beberapa broadcast domain. Host di VLAN berbeda membutuhkan perangkat Layer 3 untuk berkomunikasi. **Access port** membawa satu VLAN data (dan opsional satu voice VLAN), sedangkan **trunk** membawa banyak VLAN dengan menyisipkan tag 802.1Q 4-byte yang berisi VLAN ID 12-bit.",
                    en: "A **VLAN** divides one switch into several broadcast domains. Hosts in different VLANs need a Layer 3 device to communicate. An **access port** carries one data VLAN (and optionally one voice VLAN), while a **trunk** carries many VLANs by inserting a 4-byte 802.1Q tag that holds a 12-bit VLAN ID.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Frame pada **native VLAN** dikirim tanpa tag. Jika native VLAN di kedua ujung berbeda, trafik bocor antar VLAN dan CDP mencatat native VLAN mismatch. Praktik yang baik: pakai VLAN kosong sebagai native, dan matikan DTP.",
                    en: "Frames in the **native VLAN** are sent untagged. If the native VLAN differs at each end, traffic leaks between VLANs and CDP logs a native VLAN mismatch. Good practice is to use an unused VLAN as native and to turn off DTP.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Hasil negosiasi DTP antar dua switch", en: "DTP negotiation results between two switches" },
                  head: [
                    { id: "Mode", en: "Mode" },
                    { id: "dynamic auto", en: "dynamic auto" },
                    { id: "dynamic desirable", en: "dynamic desirable" },
                    { id: "trunk", en: "trunk" },
                    { id: "access", en: "access" },
                  ],
                  rows: [
                    [
                      { id: "dynamic auto", en: "dynamic auto" },
                      { id: "Access", en: "Access" },
                      { id: "Trunk", en: "Trunk" },
                      { id: "Trunk", en: "Trunk" },
                      { id: "Access", en: "Access" },
                    ],
                    [
                      { id: "dynamic desirable", en: "dynamic desirable" },
                      { id: "Trunk", en: "Trunk" },
                      { id: "Trunk", en: "Trunk" },
                      { id: "Trunk", en: "Trunk" },
                      { id: "Access", en: "Access" },
                    ],
                    [
                      { id: "trunk", en: "trunk" },
                      { id: "Trunk", en: "Trunk" },
                      { id: "Trunk", en: "Trunk" },
                      { id: "Trunk", en: "Trunk" },
                      { id: "Tidak konsisten", en: "Inconsistent" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "VLAN, access port, dan trunk", en: "VLANs, an access port, and a trunk" },
                  code: [
                    "SW1(config)# vlan 10",
                    "SW1(config-vlan)# name STAFF",
                    "SW1(config)# vlan 20",
                    "SW1(config-vlan)# name VOICE",
                    "SW1(config)# interface GigabitEthernet1/0/5",
                    "SW1(config-if)# switchport mode access",
                    "SW1(config-if)# switchport access vlan 10",
                    "SW1(config-if)# switchport voice vlan 20",
                    "SW1(config-if)# spanning-tree portfast",
                    "SW1(config-if)# spanning-tree bpduguard enable",
                    "SW1(config)# interface GigabitEthernet1/0/24",
                    "SW1(config-if)# switchport mode trunk",
                    "SW1(config-if)# switchport trunk native vlan 999",
                    "SW1(config-if)# switchport trunk allowed vlan 10,20,999",
                    "SW1(config-if)# switchport nonegotiate",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Inter-VLAN routing bisa memakai **router-on-a-stick** (subinterface dengan `encapsulation dot1q`) atau **SVI** di switch Layer 3. SVI lebih umum karena routing dilakukan di hardware.",
                    en: "Inter-VLAN routing can use **router-on-a-stick** (subinterfaces with `encapsulation dot1q`) or **SVIs** on a Layer 3 switch. SVIs are more common because routing happens in hardware.",
                  },
                },
              ],
            },
            {
              title: { id: "CDP, LLDP, dan EtherChannel", en: "CDP, LLDP, and EtherChannel" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Dua protokol penemuan tetangga", en: "Two neighbor discovery protocols" },
                  head: [
                    { id: "Sifat", en: "Property" },
                    { id: "CDP", en: "CDP" },
                    { id: "LLDP", en: "LLDP" },
                  ],
                  rows: [
                    [
                      { id: "Standar", en: "Standard" },
                      { id: "Milik Cisco", en: "Cisco proprietary" },
                      { id: "IEEE 802.1AB", en: "IEEE 802.1AB" },
                    ],
                    [
                      { id: "Default di Catalyst", en: "Default on Catalyst" },
                      { id: "Aktif", en: "Enabled" },
                      { id: "Nonaktif", en: "Disabled" },
                    ],
                    [
                      { id: "Interval kirim", en: "Send interval" },
                      { id: "60 detik", en: "60 seconds" },
                      { id: "30 detik", en: "30 seconds" },
                    ],
                    [
                      { id: "Holdtime", en: "Holdtime" },
                      { id: "180 detik", en: "180 seconds" },
                      { id: "120 detik", en: "120 seconds" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**EtherChannel** menggabungkan beberapa link fisik menjadi satu link logis, sehingga STP melihatnya sebagai satu port. **LACP** (IEEE 802.3ad) memakai mode `active` dan `passive`; channel terbentuk jika paling sedikit satu sisi `active`. PAgP milik Cisco memakai `desirable` dan `auto`. Semua anggota harus sama dalam speed, duplex, mode, native VLAN, dan daftar VLAN.",
                    en: "**EtherChannel** bundles physical links into one logical link, which STP sees as a single port. **LACP** (IEEE 802.3ad) uses `active` and `passive` modes; a channel forms when at least one side is `active`. Cisco's PAgP uses `desirable` and `auto`. All members must match in speed, duplex, mode, native VLAN, and VLAN list.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "EtherChannel dengan LACP", en: "EtherChannel with LACP" },
                  code: [
                    "SW1(config)# interface range GigabitEthernet1/0/23 - 24",
                    "SW1(config-if-range)# channel-group 1 mode active",
                    "SW1(config)# interface Port-channel1",
                    "SW1(config-if)# switchport mode trunk",
                    "SW1(config-if)# switchport trunk allowed vlan 10,20",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Rapid PVST+", en: "Rapid PVST+" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "STP mencegah loop Layer 2 dengan memblokir jalur cadangan. Switch dengan **bridge ID** terendah (priority, lalu MAC) menjadi root. Rapid PVST+ menjalankan satu instance 802.1w untuk setiap VLAN dan konvergen dalam hitungan detik memakai mekanisme proposal/agreement.",
                    en: "STP prevents Layer 2 loops by blocking backup paths. The switch with the lowest **bridge ID** (priority, then MAC) becomes root. Rapid PVST+ runs one 802.1w instance per VLAN and converges within seconds using proposal/agreement.",
                  },
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "**Root port**: jalur terbaik menuju root, satu di setiap switch non-root.",
                      en: "**Root port**: the best path to the root, one on every non-root switch.",
                    },
                    {
                      id: "**Designated port**: port yang meneruskan trafik untuk satu segmen.",
                      en: "**Designated port**: the port that forwards for a segment.",
                    },
                    {
                      id: "**Alternate port**: cadangan untuk root port, dalam state discarding.",
                      en: "**Alternate port**: a backup for the root port, in the discarding state.",
                    },
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**PortFast** membuat port endpoint langsung forwarding. **BPDU Guard** menonaktifkan port itu (err-disabled) jika ada BPDU masuk. **Root Guard** menolak switch lain yang mencoba menjadi root.",
                    en: "**PortFast** puts an endpoint port straight into forwarding. **BPDU Guard** shuts that port down (err-disabled) if a BPDU arrives. **Root Guard** rejects another switch that tries to become root.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Menetapkan root bridge", en: "Setting the root bridge" },
                  code: [
                    "SW1(config)# spanning-tree mode rapid-pvst",
                    "SW1(config)# spanning-tree vlan 10,20 root primary",
                    "SW2(config)# spanning-tree vlan 10,20 priority 28672",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Wireless dasar", en: "Wireless basics" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Pita frekuensi Wi-Fi", en: "Wi-Fi frequency bands" },
                  head: [
                    { id: "Pita", en: "Band" },
                    { id: "Kelebihan", en: "Strength" },
                    { id: "Keterbatasan", en: "Limitation" },
                  ],
                  rows: [
                    [
                      { id: "2.4 GHz", en: "2.4 GHz" },
                      { id: "Jangkauan lebih jauh", en: "Longer range" },
                      { id: "Hanya kanal 1, 6, 11 yang tidak tumpang tindih", en: "Only channels 1, 6, 11 do not overlap" },
                    ],
                    [
                      { id: "5 GHz", en: "5 GHz" },
                      { id: "Banyak kanal, throughput tinggi", en: "Many channels, high throughput" },
                      { id: "Jangkauan lebih pendek, ada DFS", en: "Shorter range, DFS applies" },
                    ],
                    [
                      { id: "6 GHz", en: "6 GHz" },
                      { id: "Spektrum bersih untuk Wi-Fi 6E dan 7", en: "Clean spectrum for Wi-Fi 6E and 7" },
                      { id: "Butuh klien baru dan WPA3", en: "Needs new clients and WPA3" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**Lightweight AP** dikendalikan WLC melalui tunnel **CAPWAP** (UDP 5246 untuk control, 5247 untuk data). Pada mode local, trafik klien melewati WLC. Pada **FlexConnect**, AP di cabang dapat melakukan switching secara lokal dan tetap melayani klien saat WAN putus.",
                    en: "A **lightweight AP** is managed by a WLC through a **CAPWAP** tunnel (UDP 5246 for control, 5247 for data). In local mode, client traffic passes through the WLC. With **FlexConnect**, a branch AP can switch locally and keep serving clients when the WAN is down.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Untuk keamanan, **WPA2** memakai AES-CCMP. **WPA3-Personal** mengganti PSK dengan **SAE**, yang tahan terhadap tebakan password offline. Mode Enterprise memakai 802.1X dan server RADIUS.",
                    en: "For security, **WPA2** uses AES-CCMP. **WPA3-Personal** replaces PSK with **SAE**, which resists offline password guessing. Enterprise mode uses 802.1X with a RADIUS server.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Istilah wireless", en: "Wireless terms" },
                  head: [
                    { id: "Istilah", en: "Term" },
                    { id: "Arti", en: "Meaning" },
                  ],
                  rows: [
                    [
                      { id: "SSID", en: "SSID" },
                      { id: "Nama jaringan yang dilihat pengguna", en: "The network name users see" },
                    ],
                    [
                      { id: "BSSID", en: "BSSID" },
                      { id: "MAC address radio AP untuk satu SSID", en: "The AP radio's MAC address for one SSID" },
                    ],
                    [
                      { id: "ESS", en: "ESS" },
                      {
                        id: "Beberapa AP dengan SSID yang sama, tempat klien bisa roaming",
                        en: "Several APs with the same SSID, where clients can roam",
                      },
                    ],
                    [
                      { id: "RSSI", en: "RSSI" },
                      {
                        id: "Kuat sinyal; -67 dBm atau lebih baik untuk suara",
                        en: "Signal strength; -67 dBm or better for voice",
                      },
                    ],
                    [
                      { id: "SNR", en: "SNR" },
                      {
                        id: "Selisih sinyal dan noise; 25 dB atau lebih baik untuk suara",
                        en: "Signal minus noise; 25 dB or better for voice",
                      },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Di Catalyst 9800, konfigurasi dibagi tiga: **WLAN** (SSID dan keamanan), **policy profile** (VLAN dan cara switching), dan **policy tag** yang memasangkan keduanya ke AP. Port switch ke AP lokal cukup access port, sedangkan port ke AP FlexConnect biasanya trunk.",
                    en: "On a Catalyst 9800, configuration has three parts: the **WLAN** (SSID and security), the **policy profile** (VLAN and switching), and the **policy tag** that links them to APs. A switch port to a local mode AP can be an access port, while a FlexConnect AP usually needs a trunk.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: {
                    id: "WLC 9800: SSID staf dengan 802.1X dan SSID tamu dengan PSK",
                    en: "9800 WLC: a staff SSID with 802.1X and a guest SSID with PSK",
                  },
                  code: [
                    "WLC(config)# wlan STAF 1 Kantor-Staf",
                    "WLC(config-wlan)# security dot1x authentication-list ISE",
                    "WLC(config-wlan)# no shutdown",
                    "WLC(config)# wlan TAMU 2 Kantor-Tamu",
                    "WLC(config-wlan)# no security wpa akm dot1x",
                    "WLC(config-wlan)# security wpa akm psk",
                    "WLC(config-wlan)# security wpa psk set-key ascii 0 TamuLab123",
                    "WLC(config-wlan)# no shutdown",
                    "!",
                    "WLC(config)# wireless profile policy PP-STAF",
                    "WLC(config-wireless-policy)# vlan 10",
                    "WLC(config-wireless-policy)# no shutdown",
                    "WLC(config)# wireless profile policy PP-TAMU",
                    "WLC(config-wireless-policy)# vlan 99",
                    "WLC(config-wireless-policy)# no shutdown",
                    "!",
                    "WLC(config)# wireless tag policy KANTOR",
                    "WLC(config-policy-tag)# wlan STAF policy PP-STAF",
                    "WLC(config-policy-tag)# wlan TAMU policy PP-TAMU",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show vlan brief",
              note: {
                id: "VLAN yang ada dan access port di dalamnya. Trunk tidak muncul di sini.",
                en: "Existing VLANs and their access ports. Trunks do not appear here.",
              },
            },
            {
              cmd: "show interfaces trunk",
              note: {
                id: "Mode, native VLAN, VLAN yang diizinkan, dan VLAN yang forwarding.",
                en: "Mode, native VLAN, allowed VLANs, and forwarding VLANs.",
              },
            },
            {
              cmd: "show etherchannel summary",
              note: {
                id: "Kode `SU` berarti Port-channel Layer 2 aktif, `P` berarti anggota tergabung.",
                en: "`SU` means the Layer 2 port-channel is up, `P` means a member is bundled.",
              },
            },
            {
              cmd: "show spanning-tree vlan 10",
              note: { id: "Root bridge, peran port, state, dan cost.", en: "Root bridge, port roles, states, and costs." },
            },
            {
              cmd: "show interfaces status err-disabled",
              note: {
                id: "Port yang dimatikan BPDU Guard atau port security.",
                en: "Ports shut down by BPDU Guard or port security.",
              },
            },
            {
              cmd: "show cdp neighbors detail",
              note: { id: "Model, IP manajemen, dan port tetangga.", en: "Neighbor model, management IP, and port." },
            },
            {
              cmd: "show wlan summary",
              note: {
                id: "Di WLC 9800: SSID, status, dan metode keamanannya.",
                en: "On a 9800 WLC: SSIDs, their status, and security method.",
              },
            },
            {
              cmd: "show ap summary",
              note: {
                id: "Di WLC 9800: AP yang bergabung, model, dan IP address.",
                en: "On a 9800 WLC: joined APs, models, and IP addresses.",
              },
            },
            {
              cmd: "show wireless client summary",
              note: {
                id: "Di WLC 9800: klien, AP yang dipakai, dan statusnya (Run berarti siap).",
                en: "On a 9800 WLC: clients, their AP, and state (Run means ready).",
              },
            },
          ],
          takeaways: [
            {
              id: "Access port membawa satu VLAN data; trunk membawa banyak VLAN dengan tag 802.1Q.",
              en: "An access port carries one data VLAN; a trunk carries many VLANs with 802.1Q tags.",
            },
            {
              id: "Native VLAN tidak diberi tag dan harus sama di kedua ujung trunk.",
              en: "The native VLAN is untagged and must match at both ends of a trunk.",
            },
            {
              id: "LACP terbentuk pada active-active atau active-passive, tidak pada passive-passive.",
              en: "LACP forms with active-active or active-passive, not passive-passive.",
            },
            {
              id: "Root bridge adalah switch dengan priority terendah; jika sama, MAC terendah menang.",
              en: "The root bridge has the lowest priority; on a tie, the lowest MAC wins.",
            },
            {
              id: "Pasangkan PortFast dengan BPDU Guard di semua port endpoint.",
              en: "Pair PortFast with BPDU Guard on every endpoint port.",
            },
          ],
          lab: {
            title: { id: "VLAN, trunk, LACP, dan router-on-a-stick", en: "VLANs, a trunk, LACP, and router-on-a-stick" },
            goal: {
              id: "SW1 dan SW2 terhubung dengan dua kabel yang digabung menjadi Port-channel1. SW1 menjadi root bridge, dan R1 merutekan antara VLAN 10 dan VLAN 20.",
              en: "SW1 and SW2 are joined by two cables bundled into Port-channel1. SW1 is the root bridge, and R1 routes between VLAN 10 and VLAN 20.",
            },
            topology: {
              height: 350,
              nodes: [
                {
                  name: "R1",
                  type: "router",
                  x: 210,
                  y: 55,
                  notes: [".10: 10.10.10.1/24", ".20: 10.10.20.1/24"],
                },
                {
                  name: "SW1",
                  type: "switch",
                  x: 210,
                  y: 185,
                  notes: ["Root bridge"],
                },
                {
                  name: "SW2",
                  type: "switch",
                  x: 590,
                  y: 185,
                  notes: [],
                },
                {
                  name: "PC-A",
                  type: "pc",
                  x: 210,
                  y: 305,
                  notes: ["VLAN 10: 10.10.10.11"],
                },
                {
                  name: "PC-B",
                  type: "pc",
                  x: 590,
                  y: 305,
                  notes: ["VLAN 20: 10.10.20.11"],
                },
              ],
              links: [
                {
                  a: "R1",
                  b: "SW1",
                  aPort: "Gi0/0/0",
                  bPort: "Gi1/0/1",
                },
                {
                  a: "SW1",
                  b: "SW2",
                  aPort: "Gi1/0/23",
                  bPort: "Gi1/0/23",
                  shift: -9,
                },
                {
                  a: "SW1",
                  b: "SW2",
                  net: "Gi1/0/24, Po1 (LACP)",
                  shift: 9,
                },
                {
                  a: "SW1",
                  b: "PC-A",
                  aPort: "Gi1/0/5",
                },
                {
                  a: "SW2",
                  b: "PC-B",
                  aPort: "Gi1/0/5",
                },
              ],
            },
            configs: [
              {
                device: "SW1",
                code: [
                  "hostname SW1",
                  "spanning-tree mode rapid-pvst",
                  "spanning-tree vlan 10,20 priority 24576",
                  "!",
                  "vlan 10",
                  " name STAFF",
                  "vlan 20",
                  " name VOICE",
                  "vlan 999",
                  " name NATIVE-UNUSED",
                  "!",
                  "interface GigabitEthernet1/0/1",
                  " description Trunk to R1",
                  " switchport mode trunk",
                  " switchport trunk native vlan 999",
                  " switchport trunk allowed vlan 10,20,999",
                  " switchport nonegotiate",
                  " spanning-tree portfast trunk",
                  "!",
                  "interface GigabitEthernet1/0/5",
                  " description PC-A",
                  " switchport mode access",
                  " switchport access vlan 10",
                  " spanning-tree portfast",
                  " spanning-tree bpduguard enable",
                  "!",
                  "interface Port-channel1",
                  " switchport mode trunk",
                  " switchport trunk native vlan 999",
                  " switchport trunk allowed vlan 10,20,999",
                  " switchport nonegotiate",
                  "!",
                  "interface range GigabitEthernet1/0/23 - 24",
                  " description Po1 to SW2",
                  " switchport mode trunk",
                  " switchport trunk native vlan 999",
                  " switchport trunk allowed vlan 10,20,999",
                  " switchport nonegotiate",
                  " channel-group 1 mode active",
                ].join('\n'),
              },
              {
                device: "SW2",
                code: [
                  "hostname SW2",
                  "spanning-tree mode rapid-pvst",
                  "spanning-tree vlan 10,20 priority 28672",
                  "!",
                  "vlan 10",
                  " name STAFF",
                  "vlan 20",
                  " name VOICE",
                  "vlan 999",
                  " name NATIVE-UNUSED",
                  "!",
                  "interface GigabitEthernet1/0/5",
                  " description PC-B",
                  " switchport mode access",
                  " switchport access vlan 20",
                  " spanning-tree portfast",
                  " spanning-tree bpduguard enable",
                  "!",
                  "interface Port-channel1",
                  " switchport mode trunk",
                  " switchport trunk native vlan 999",
                  " switchport trunk allowed vlan 10,20,999",
                  " switchport nonegotiate",
                  "!",
                  "interface range GigabitEthernet1/0/23 - 24",
                  " description Po1 to SW1",
                  " switchport mode trunk",
                  " switchport trunk native vlan 999",
                  " switchport trunk allowed vlan 10,20,999",
                  " switchport nonegotiate",
                  " channel-group 1 mode passive",
                ].join('\n'),
              },
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " no ip address",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/0.10",
                  " encapsulation dot1Q 10",
                  " ip address 10.10.10.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0.20",
                  " encapsulation dot1Q 20",
                  " ip address 10.10.20.1 255.255.255.0",
                ].join('\n'),
              },
              {
                device: "PC-A",
                title: { id: "Pengaturan IP di PC-A", en: "IP settings on PC-A" },
                lang: "out",
                code: [
                  "IPv4 address     10.10.10.11",
                  "Subnet mask      255.255.255.0",
                  "IPv4 gateway     10.10.10.1",
                ].join('\n'),
              },
              {
                device: "PC-B",
                title: { id: "Pengaturan IP di PC-B", en: "IP settings on PC-B" },
                lang: "out",
                code: [
                  "IPv4 address     10.10.20.11",
                  "Subnet mask      255.255.255.0",
                  "IPv4 gateway     10.10.20.1",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show etherchannel summary` di kedua switch harus menampilkan Po1(SU) dengan dua anggota berkode P.",
                en: "`show etherchannel summary` on both switches should show Po1(SU) with two members marked P.",
              },
              {
                id: "`show spanning-tree vlan 10` di SW1 harus berisi \"This bridge is the root\".",
                en: "`show spanning-tree vlan 10` on SW1 should say \"This bridge is the root\".",
              },
              {
                id: "Ping dari PC-A ke PC-B berhasil lewat R1. Cabut satu kabel Port-channel1, dan ping tetap berjalan.",
                en: "A ping from PC-A to PC-B works through R1. Unplug one Port-channel1 cable and the ping keeps working.",
              },
            ],
          },
          quiz: [
            {
              q: { id: "Berapa bit VLAN ID di dalam tag 802.1Q?", en: "How many bits are in the VLAN ID of an 802.1Q tag?" },
              options: [
                { id: "12", en: "12" },
                { id: "16", en: "16" },
                { id: "8", en: "8" },
                { id: "24", en: "24" },
              ],
              answer: 0,
              why: {
                id: "VLAN ID 12-bit memberi 4096 nilai, dengan 0 dan 4095 dicadangkan. Angka 24 bit adalah ukuran VNI pada VXLAN.",
                en: "The 12-bit VLAN ID gives 4096 values, with 0 and 4095 reserved. A 24-bit field is the size of a VXLAN VNI.",
              },
            },
            {
              q: {
                id: "Kedua sisi link diset switchport mode dynamic auto. Apa hasilnya?",
                en: "Both ends of a link are set to switchport mode dynamic auto. What is the result?",
              },
              options: [
                { id: "Link tidak bisa naik", en: "The link cannot come up" },
                { id: "Port menjadi err-disabled", en: "The ports go err-disabled" },
                { id: "Link menjadi trunk", en: "The link becomes a trunk" },
                { id: "Link menjadi access", en: "The link becomes an access link" },
              ],
              answer: 3,
              why: {
                id: "Mode auto hanya menunggu ajakan. Karena tidak ada sisi yang memulai negosiasi, link tetap access.",
                en: "Auto mode only waits for an offer. With neither side starting the negotiation, the link stays in access mode.",
              },
            },
            {
              q: {
                id: "Bagaimana frame pada native VLAN dikirim melalui trunk 802.1Q?",
                en: "How are native VLAN frames sent over an 802.1Q trunk?",
              },
              options: [
                { id: "Dalam enkapsulasi ISL", en: "In ISL encapsulation" },
                { id: "Tanpa tag", en: "Untagged" },
                { id: "Dengan tag VLAN 1", en: "Tagged as VLAN 1" },
                { id: "Dengan tag ganda", en: "Double-tagged" },
              ],
              answer: 1,
              why: {
                id: "Secara default, native VLAN dikirim tanpa tag. Karena itu kedua ujung harus sepakat VLAN mana yang menjadi native.",
                en: "The native VLAN is sent untagged by default, so both ends must agree on which VLAN is native.",
              },
            },
            {
              q: {
                id: "Kombinasi mode mana yang membentuk EtherChannel LACP?",
                en: "Which mode combination forms an LACP EtherChannel?",
              },
              options: [
                { id: "passive dan passive", en: "passive and passive" },
                { id: "desirable dan auto", en: "desirable and auto" },
                { id: "active dan passive", en: "active and passive" },
                { id: "on dan active", en: "on and active" },
              ],
              answer: 2,
              why: {
                id: "Paling sedikit satu sisi harus active. Desirable/auto adalah PAgP, dan mode on tidak mengirim LACP sehingga tidak cocok dengan active.",
                en: "At least one side must be active. Desirable/auto belongs to PAgP, and on mode sends no LACP, so it does not match active.",
              },
            },
            {
              q: {
                id: "Semua switch memakai priority default. Switch mana yang menjadi root bridge?",
                en: "All switches use the default priority. Which switch becomes the root bridge?",
              },
              options: [
                { id: "Yang memiliki port aktif terbanyak", en: "The one with the most active ports" },
                { id: "Yang memiliki MAC address terendah", en: "The one with the lowest MAC address" },
                { id: "Yang memiliki MAC address tertinggi", en: "The one with the highest MAC address" },
                { id: "Yang memiliki IP manajemen terendah", en: "The one with the lowest management IP" },
              ],
              answer: 1,
              why: {
                id: "Bridge ID terdiri dari priority dan MAC. Jika priority sama, MAC terendah menang, yang sering berarti switch paling tua.",
                en: "The bridge ID combines priority and MAC. On equal priority the lowest MAC wins, which often means the oldest switch.",
              },
            },
            {
              q: {
                id: "Port dengan PortFast dan BPDU Guard menerima BPDU. Apa yang terjadi?",
                en: "A port with PortFast and BPDU Guard receives a BPDU. What happens?",
              },
              options: [
                { id: "Port pindah ke native VLAN", en: "The port moves to the native VLAN" },
                { id: "Port menjadi root port", en: "The port becomes a root port" },
                { id: "Port masuk ke state err-disabled", en: "The port goes err-disabled" },
                { id: "BPDU diabaikan dan port tetap aktif", en: "The BPDU is ignored and the port stays up" },
              ],
              answer: 2,
              why: {
                id: "BPDU Guard mematikan port agar switch liar tidak bisa mengubah topologi STP. Yang mengabaikan BPDU adalah BPDU Filter.",
                en: "BPDU Guard shuts the port so a rogue switch cannot change the STP topology. Ignoring BPDUs is what BPDU Filter does.",
              },
            },
            {
              q: { id: "Perbedaan apa yang benar antara CDP dan LLDP?", en: "Which statement about CDP and LLDP is correct?" },
              options: [
                { id: "CDP adalah standar IEEE, LLDP milik Cisco", en: "CDP is an IEEE standard, LLDP is Cisco proprietary" },
                { id: "LLDP adalah standar IEEE, CDP milik Cisco", en: "LLDP is an IEEE standard, CDP is Cisco proprietary" },
                { id: "CDP bekerja di Layer 3, LLDP di Layer 2", en: "CDP works at Layer 3, LLDP at Layer 2" },
                { id: "Hanya CDP yang dapat menampilkan port tetangga", en: "Only CDP can show the neighbor port" },
              ],
              answer: 1,
              why: {
                id: "LLDP adalah IEEE 802.1AB dan cocok untuk lingkungan multi-vendor. Keduanya bekerja di Layer 2 dan menampilkan port tetangga.",
                en: "LLDP is IEEE 802.1AB and suits multivendor networks. Both work at Layer 2 and show the neighbor port.",
              },
            },
            {
              q: { id: "Kanal 2.4 GHz mana yang tidak saling tumpang tindih?", en: "Which 2.4 GHz channels do not overlap?" },
              options: [
                { id: "1, 5, 9", en: "1, 5, 9" },
                { id: "2, 6, 10", en: "2, 6, 10" },
                { id: "1, 6, 11", en: "1, 6, 11" },
                { id: "3, 6, 9", en: "3, 6, 9" },
              ],
              answer: 2,
              why: {
                id: "Kanal 2.4 GHz selebar sekitar 20 sampai 22 MHz dengan jarak antar nomor 5 MHz, jadi butuh selisih 5 nomor. Hanya 1, 6, dan 11 yang memenuhi.",
                en: "A 2.4 GHz channel is about 20 to 22 MHz wide with 5 MHz spacing, so channels must be 5 apart. Only 1, 6, and 11 qualify.",
              },
            },
            {
              q: {
                id: "Protokol apa yang dipakai lightweight AP untuk berkomunikasi dengan WLC?",
                en: "Which protocol does a lightweight AP use to talk to a WLC?",
              },
              options: [
                { id: "CAPWAP", en: "CAPWAP" },
                { id: "PAgP", en: "PAgP" },
                { id: "GRE", en: "GRE" },
                { id: "VXLAN", en: "VXLAN" },
              ],
              answer: 0,
              why: {
                id: "CAPWAP memakai UDP 5246 untuk control dan UDP 5247 untuk data.",
                en: "CAPWAP uses UDP 5246 for control and UDP 5247 for data.",
              },
            },
            {
              q: {
                id: "Apa keunggulan utama SAE pada WPA3-Personal dibanding PSK pada WPA2?",
                en: "What is the main advantage of SAE in WPA3-Personal over PSK in WPA2?",
              },
              options: [
                { id: "Tahan terhadap serangan tebakan offline", en: "It resists offline dictionary attacks" },
                { id: "Tidak membutuhkan password sama sekali", en: "It needs no password at all" },
                { id: "Memakai TKIP yang lebih cepat", en: "It uses the faster TKIP cipher" },
                { id: "Mewajibkan server RADIUS di setiap lokasi", en: "It requires a RADIUS server at every site" },
              ],
              answer: 0,
              why: {
                id: "SAE melakukan pertukaran kunci yang membuat penyerang harus mencoba setiap password secara langsung. TKIP justru sudah usang.",
                en: "SAE performs a key exchange that forces an attacker to try each password live. TKIP is actually deprecated.",
              },
            },
            {
              q: {
                id: "Host di VLAN 10 dan VLAN 20 pada switch Layer 2 yang sama tidak bisa saling ping. Mengapa?",
                en: "Hosts in VLAN 10 and VLAN 20 on the same Layer 2 switch cannot ping each other. Why?",
              },
              options: [
                { id: "Port harus memakai full-duplex", en: "The ports must use full duplex" },
                { id: "STP memblokir kedua port", en: "STP is blocking both ports" },
                { id: "Kedua VLAN memakai tag yang sama", en: "Both VLANs use the same tag" },
                { id: "Dibutuhkan routing antar VLAN", en: "Inter-VLAN routing is required" },
              ],
              answer: 3,
              why: {
                id: "Setiap VLAN adalah broadcast domain terpisah, sehingga komunikasi membutuhkan router atau SVI di switch Layer 3.",
                en: "Each VLAN is a separate broadcast domain, so communication needs a router or an SVI on a Layer 3 switch.",
              },
            },
            {
              q: {
                id: "Konfigurasi router-on-a-stick yang benar untuk VLAN 30 adalah?",
                en: "Which command correctly prepares a router-on-a-stick subinterface for VLAN 30?",
              },
              options: [
                { id: "switchport access vlan 30", en: "switchport access vlan 30" },
                { id: "encapsulation dot1q 30", en: "encapsulation dot1q 30" },
                { id: "switchport trunk vlan 30", en: "switchport trunk vlan 30" },
                { id: "vlan 30 dot1q enable", en: "vlan 30 dot1q enable" },
              ],
              answer: 1,
              why: {
                id: "Subinterface router butuh encapsulation dot1q dengan VLAN ID. Perintah switchport hanya berlaku pada port Layer 2 switch.",
                en: "A router subinterface needs encapsulation dot1q with the VLAN ID. The switchport commands apply only to Layer 2 switch ports.",
              },
            },
            {
              q: {
                id: "Peran port apa di Rapid PVST+ yang menjadi cadangan langsung untuk root port?",
                en: "Which Rapid PVST+ port role is the immediate backup for the root port?",
              },
              options: [
                { id: "Disabled", en: "Disabled" },
                { id: "Alternate", en: "Alternate" },
                { id: "Designated", en: "Designated" },
                { id: "Backup", en: "Backup" },
              ],
              answer: 1,
              why: {
                id: "Alternate port menerima BPDU lebih baik dari switch lain dan bisa langsung mengambil alih. Backup port adalah cadangan untuk designated port di segmen yang sama.",
                en: "An alternate port hears superior BPDUs from another switch and can take over at once. A backup port backs up a designated port on the same segment.",
              },
            },
            {
              q: {
                id: "Output show etherchannel summary menampilkan Po1(SU). Apa artinya?",
                en: "show etherchannel summary displays Po1(SU). What does it mean?",
              },
              options: [
                { id: "Port-channel sedang suspended", en: "A port-channel that is suspended" },
                { id: "Port-channel berdiri sendiri dan down", en: "A stand-alone port-channel that is down" },
                { id: "Port-channel Layer 3 dan sedang aktif", en: "A Layer 3 port-channel that is in use" },
                { id: "Port-channel Layer 2 dan sedang aktif", en: "A Layer 2 port-channel that is in use" },
              ],
              answer: 3,
              why: {
                id: "S berarti Layer2 dan U berarti in use. Port-channel Layer 3 yang aktif ditampilkan sebagai RU.",
                en: "S means Layer2 and U means in use. An active Layer 3 port-channel appears as RU.",
              },
            },
            {
              q: {
                id: "Trunk hanya mengizinkan VLAN 10 dan 20. Perintah mana yang menambahkan VLAN 30 tanpa menghapus yang lain?",
                en: "A trunk allows only VLANs 10 and 20. Which command adds VLAN 30 without removing the others?",
              },
              options: [
                { id: "switchport trunk allowed vlan add 30", en: "switchport trunk allowed vlan add 30" },
                { id: "switchport trunk native vlan 30", en: "switchport trunk native vlan 30" },
                { id: "switchport trunk allowed vlan except 30", en: "switchport trunk allowed vlan except 30" },
                { id: "switchport trunk allowed vlan 30", en: "switchport trunk allowed vlan 30" },
              ],
              answer: 0,
              why: {
                id: "Tanpa kata add, daftar lama akan diganti seluruhnya oleh VLAN 30. Ini kesalahan operasional yang sangat umum.",
                en: "Without the add keyword, the whole list is replaced by VLAN 30. This is a very common operational mistake.",
              },
            },
            {
              q: {
                id: "Mode AP mana yang tetap melayani klien secara lokal saat koneksi ke WLC pusat putus?",
                en: "Which AP mode keeps serving clients locally when the link to the central WLC fails?",
              },
              options: [
                { id: "Sniffer", en: "Sniffer" },
                { id: "Local", en: "Local" },
                { id: "Monitor", en: "Monitor" },
                { id: "FlexConnect", en: "FlexConnect" },
              ],
              answer: 3,
              why: {
                id: "FlexConnect mendukung local switching dan mode standalone. AP dalam mode local bergantung pada tunnel CAPWAP ke WLC.",
                en: "FlexConnect supports local switching and standalone operation. An AP in local mode depends on its CAPWAP tunnel to the WLC.",
              },
            },
            {
              q: {
                id: "Apa akibat native VLAN yang berbeda di dua ujung trunk?",
                en: "What results from different native VLANs at the two ends of a trunk?",
              },
              options: [
                { id: "Trafik tanpa tag masuk ke VLAN yang salah", en: "Untagged traffic lands in the wrong VLAN" },
                { id: "Semua trafik bertag langsung dibuang", en: "All tagged traffic is dropped at once" },
                { id: "Kedua switch melakukan reload", en: "Both switches reload" },
                { id: "VLAN ID otomatis disamakan", en: "The VLAN IDs are matched automatically" },
              ],
              answer: 0,
              why: {
                id: "Setiap sisi menempatkan frame tanpa tag ke native VLAN miliknya sendiri, sehingga dua VLAN tersambung tanpa sengaja. Trafik bertag tidak terpengaruh.",
                en: "Each side puts untagged frames into its own native VLAN, which joins two VLANs by accident. Tagged traffic is unaffected.",
              },
            },
            {
              q: {
                id: "Berapa default priority STP pada switch Cisco?",
                en: "What is the default STP priority on a Cisco switch?",
              },
              options: [
                { id: "65535", en: "65535" },
                { id: "24576", en: "24576" },
                { id: "4096", en: "4096" },
                { id: "32768", en: "32768" },
              ],
              answer: 3,
              why: {
                id: "Default adalah 32768, ditambah VLAN ID sebagai extended system ID. Perintah root primary biasanya menurunkannya ke 24576.",
                en: "The default is 32768, plus the VLAN ID as the extended system ID. The root primary command usually lowers it to 24576.",
              },
            },
            {
              q: { id: "Apa fungsi perintah switchport nonegotiate?", en: "What does the switchport nonegotiate command do?" },
              options: [
                { id: "Mematikan pertukaran LACP", en: "Turns off LACP exchange" },
                { id: "Mematikan autonegotiation speed", en: "Turns off speed autonegotiation" },
                { id: "Menghentikan pengiriman pesan DTP", en: "Stops the port from sending DTP messages" },
                { id: "Menghentikan pengiriman BPDU", en: "Stops the port from sending BPDUs" },
              ],
              answer: 2,
              why: {
                id: "Perintah ini mencegah negosiasi trunk lewat DTP, yang mengurangi risiko VLAN hopping.",
                en: "It prevents trunk negotiation through DTP, which reduces the risk of VLAN hopping.",
              },
            },
            {
              q: {
                id: "Keuntungan apa yang diberikan EtherChannel terhadap STP?",
                en: "What benefit does EtherChannel bring with respect to STP?",
              },
              options: [
                { id: "Setiap link memiliki root port sendiri", en: "Each link gets its own root port" },
                { id: "STP memblokir link dengan trafik terendah", en: "STP blocks the least-used link" },
                { id: "STP melihat gabungan link sebagai satu link", en: "STP sees the bundle as a single link" },
                { id: "STP dinonaktifkan pada semua VLAN", en: "STP is disabled for all VLANs" },
              ],
              answer: 2,
              why: {
                id: "Karena dianggap satu port logis, tidak ada anggota yang diblokir dan semua bandwidth bisa dipakai.",
                en: "Because it is one logical port, no member is blocked and all the bandwidth is usable.",
              },
            },
          ],
        },
        {
          id: "ccna-3",
          title: { id: "IP Connectivity: routing, OSPF, dan HSRP", en: "IP Connectivity: routing, OSPF, and HSRP" },
          summary: {
            id: "Cara router memilih rute, cara menulis static route, cara OSPF membentuk adjacency, dan cara gateway dibuat redundan.",
            en: "How a router picks a route, how to write static routes, how OSPF forms adjacencies, and how to make a gateway redundant.",
          },
          sections: [
            {
              title: { id: "Membaca routing table", en: "Reading the routing table" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Router memilih rute dalam dua tahap yang sering tertukar. Saat **mengisi** tabel, untuk prefix yang sama persis, router membandingkan **administrative distance (AD)** lalu **metric**. Saat **meneruskan** paket, router mencari **longest prefix match**: prefix paling spesifik selalu menang, berapa pun AD-nya.",
                    en: "A router chooses routes in two stages that are often confused. When it **fills** the table, for the exact same prefix, it compares **administrative distance (AD)** and then **metric**. When it **forwards** a packet, it looks for the **longest prefix match**: the most specific prefix always wins, whatever its AD.",
                  },
                },
                {
                  type: "code",
                  lang: "out",
                  title: { id: "Contoh routing table", en: "Sample routing table" },
                  code: [
                    "R1# show ip route",
                    "Gateway of last resort is 203.0.113.1 to network 0.0.0.0",
                    "",
                    "S*    0.0.0.0/0 [1/0] via 203.0.113.1",
                    "      10.0.0.0/8 is variably subnetted, 4 subnets, 4 masks",
                    "O        10.1.0.0/16 [110/20] via 10.0.12.2, 00:14:02, GigabitEthernet0/0/1",
                    "D        10.1.5.0/24 [90/3072] via 10.0.13.3, 00:09:41, GigabitEthernet0/0/2",
                    "C        10.0.12.0/30 is directly connected, GigabitEthernet0/0/1",
                    "L        10.0.12.1/32 is directly connected, GigabitEthernet0/0/1",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Paket ke `10.1.5.9` memakai rute `/24` lewat 10.0.13.3. Paket ke `10.1.6.9` memakai rute `/16`. Paket ke `8.8.8.8` memakai default route. Angka dalam kurung siku adalah `[AD/metric]`.",
                    en: "A packet to `10.1.5.9` uses the `/24` route through 10.0.13.3. A packet to `10.1.6.9` uses the `/16`. A packet to `8.8.8.8` uses the default route. The bracketed numbers are `[AD/metric]`.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Administrative distance default di Cisco IOS", en: "Default administrative distances in Cisco IOS" },
                  head: [
                    { id: "Sumber rute", en: "Route source" },
                    { id: "AD", en: "AD" },
                    { id: "Kode", en: "Code" },
                  ],
                  rows: [
                    [
                      { id: "Connected", en: "Connected" },
                      { id: "0", en: "0" },
                      { id: "C", en: "C" },
                    ],
                    [
                      { id: "Static", en: "Static" },
                      { id: "1", en: "1" },
                      { id: "S", en: "S" },
                    ],
                    [
                      { id: "eBGP", en: "eBGP" },
                      { id: "20", en: "20" },
                      { id: "B", en: "B" },
                    ],
                    [
                      { id: "EIGRP internal", en: "EIGRP internal" },
                      { id: "90", en: "90" },
                      { id: "D", en: "D" },
                    ],
                    [
                      { id: "OSPF", en: "OSPF" },
                      { id: "110", en: "110" },
                      { id: "O", en: "O" },
                    ],
                    [
                      { id: "IS-IS", en: "IS-IS" },
                      { id: "115", en: "115" },
                      { id: "i", en: "i" },
                    ],
                    [
                      { id: "RIP", en: "RIP" },
                      { id: "120", en: "120" },
                      { id: "R", en: "R" },
                    ],
                    [
                      { id: "EIGRP external", en: "EIGRP external" },
                      { id: "170", en: "170" },
                      { id: "D EX", en: "D EX" },
                    ],
                    [
                      { id: "iBGP", en: "iBGP" },
                      { id: "200", en: "200" },
                      { id: "B", en: "B" },
                    ],
                  ],
                },
              ],
            },
            {
              title: { id: "Static dan floating static route", en: "Static and floating static routes" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Static route cocok untuk jaringan kecil atau jalur keluar tunggal. **Floating static route** diberi AD lebih tinggi dari rute utama, sehingga baru masuk ke tabel ketika rute utama hilang. Pembahasan lengkap ada di Chapter 5.",
                    en: "Static routes suit small networks or a single exit path. A **floating static route** gets a higher AD than the primary route, so it enters the table only when the primary disappears. Chapter 5 covers static routing in full.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Default route, floating static, dan IPv6", en: "Default route, floating static, and IPv6" },
                  code: [
                    "R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                    "R1(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.1 5",
                    "R1(config)# ip route 10.50.0.0 255.255.0.0 10.0.12.2",
                    "! IPv6 link-local next hop: exit interface required",
                    "R1(config)# ipv6 route 2001:db8:50::/48 GigabitEthernet0/0/1 fe80::2",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "OSPFv2 single-area", en: "Single-area OSPFv2" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "OSPF adalah protokol **link-state**. Setiap router membagikan LSA, membangun peta (LSDB) yang sama, lalu menjalankan algoritma SPF untuk mencari jalur dengan total **cost** terendah. Cost = reference bandwidth / bandwidth interface, dengan reference default 100 Mbps. Naikkan nilainya agar 1G dan 10G bisa dibedakan.",
                    en: "OSPF is a **link-state** protocol. Each router shares LSAs, builds the same map (LSDB), and runs SPF to find the path with the lowest total **cost**. Cost = reference bandwidth / interface bandwidth, with a default reference of 100 Mbps. Raise it so that 1G and 10G links get different costs.",
                  },
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "Syarat menjadi neighbor: area ID, subnet dan mask, hello/dead timer, autentikasi, dan flag area harus sama; router ID harus unik.",
                      en: "To become neighbors: area ID, subnet and mask, hello/dead timers, authentication, and area flags must match; router IDs must be unique.",
                    },
                    {
                      id: "MTU yang berbeda membuat adjacency macet di **EXSTART/EXCHANGE**.",
                      en: "An MTU mismatch leaves the adjacency stuck in **EXSTART/EXCHANGE**.",
                    },
                    {
                      id: "Urutan state: Down, Init, 2-Way, ExStart, Exchange, Loading, Full.",
                      en: "State order: Down, Init, 2-Way, ExStart, Exchange, Loading, Full.",
                    },
                  ],
                },
                {
                  type: "table",
                  caption: { id: "Network type OSPF yang utama", en: "Main OSPF network types" },
                  head: [
                    { id: "Tipe", en: "Type" },
                    { id: "DR/BDR", en: "DR/BDR" },
                    { id: "Hello/Dead", en: "Hello/Dead" },
                    { id: "Default pada", en: "Default on" },
                  ],
                  rows: [
                    [
                      { id: "Broadcast", en: "Broadcast" },
                      { id: "Ya", en: "Yes" },
                      { id: "10/40", en: "10/40" },
                      { id: "Ethernet", en: "Ethernet" },
                    ],
                    [
                      { id: "Point-to-point", en: "Point-to-point" },
                      { id: "Tidak", en: "No" },
                      { id: "10/40", en: "10/40" },
                      { id: "Serial HDLC/PPP, GRE tunnel", en: "Serial HDLC/PPP, GRE tunnel" },
                    ],
                    [
                      { id: "Non-broadcast", en: "Non-broadcast" },
                      { id: "Ya", en: "Yes" },
                      { id: "30/120", en: "30/120" },
                      { id: "Frame Relay", en: "Frame Relay" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Pada segmen broadcast, router dengan **priority** tertinggi (lalu router ID tertinggi) menjadi **DR**. Pemilihan tidak preemptive: router yang datang belakangan tidak merebut peran. Priority 0 berarti router tidak pernah menjadi DR atau BDR.",
                    en: "On a broadcast segment, the router with the highest **priority** (then the highest router ID) becomes **DR**. The election is not preemptive: a router that arrives later does not take over. Priority 0 means the router never becomes DR or BDR.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "OSPFv2 di area 0", en: "OSPFv2 in area 0" },
                  code: [
                    "R1(config)# router ospf 1",
                    "R1(config-router)# router-id 1.1.1.1",
                    "R1(config-router)# auto-cost reference-bandwidth 100000",
                    "R1(config-router)# passive-interface default",
                    "R1(config-router)# no passive-interface GigabitEthernet0/0/1",
                    "R1(config-router)# network 10.0.12.0 0.0.0.3 area 0",
                    "R1(config-router)# default-information originate",
                    "R1(config)# interface GigabitEthernet0/0/1",
                    "R1(config-if)# ip ospf network point-to-point",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "First-hop redundancy dengan HSRP", en: "First-hop redundancy with HSRP" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Host hanya mengenal satu default gateway. **HSRP** membuat dua router berbagi satu virtual IP dan virtual MAC. Router **active** meneruskan trafik, router **standby** siap mengambil alih. Priority tertinggi menang (default 100), dan `preempt` diperlukan agar router utama kembali aktif setelah pulih.",
                    en: "Hosts know only one default gateway. **HSRP** lets two routers share a virtual IP and a virtual MAC. The **active** router forwards traffic and the **standby** router is ready to take over. The highest priority wins (default 100), and `preempt` is needed for the main router to become active again after it recovers.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Perbandingan FHRP", en: "FHRP comparison" },
                  head: [
                    { id: "Protokol", en: "Protocol" },
                    { id: "Standar", en: "Standard" },
                    { id: "Peran", en: "Roles" },
                    { id: "Load balancing", en: "Load balancing" },
                  ],
                  rows: [
                    [
                      { id: "HSRP", en: "HSRP" },
                      { id: "Cisco", en: "Cisco" },
                      { id: "Active / Standby", en: "Active / Standby" },
                      { id: "Per grup", en: "Per group" },
                    ],
                    [
                      { id: "VRRP", en: "VRRP" },
                      { id: "IETF", en: "IETF" },
                      { id: "Master / Backup", en: "Master / Backup" },
                      { id: "Per grup", en: "Per group" },
                    ],
                    [
                      { id: "GLBP", en: "GLBP" },
                      { id: "Cisco", en: "Cisco" },
                      { id: "AVG / AVF", en: "AVG / AVF" },
                      { id: "Per host, dalam satu grup", en: "Per host, within one group" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "HSRP versi 2 pada SVI", en: "HSRP version 2 on an SVI" },
                  code: [
                    "SW1(config)# interface Vlan10",
                    "SW1(config-if)# ip address 10.10.10.2 255.255.255.0",
                    "SW1(config-if)# standby version 2",
                    "SW1(config-if)# standby 10 ip 10.10.10.1",
                    "SW1(config-if)# standby 10 priority 110",
                    "SW1(config-if)# standby 10 preempt",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show ip route 10.1.5.9",
              note: { id: "Rute persis yang dipakai untuk satu tujuan.", en: "The exact route used for one destination." },
            },
            {
              cmd: "show ip ospf neighbor",
              note: {
                id: "State FULL, atau 2WAY antar DROTHER. State INIT berarti hello hanya terlihat satu arah.",
                en: "FULL state, or 2WAY between DROTHERs. INIT means hellos are seen one way only.",
              },
            },
            {
              cmd: "show ip ospf interface brief",
              note: {
                id: "Interface OSPF, area, cost, dan jumlah neighbor.",
                en: "OSPF interfaces, area, cost, and neighbor counts.",
              },
            },
            {
              cmd: "show ip protocols",
              note: {
                id: "Router ID, network yang diiklankan, dan passive interface.",
                en: "Router ID, advertised networks, and passive interfaces.",
              },
            },
            {
              cmd: "show standby brief",
              note: {
                id: "Router active dan standby, priority, dan virtual IP.",
                en: "Active and standby routers, priority, and virtual IP.",
              },
            },
            {
              cmd: "traceroute 10.50.1.1",
              note: {
                id: "Hop pertama yang tidak menjawab menunjukkan area masalah.",
                en: "The first silent hop shows where to look.",
              },
            },
          ],
          takeaways: [
            {
              id: "Longest prefix match menentukan forwarding; AD dan metric hanya menentukan rute mana yang masuk ke tabel.",
              en: "Longest prefix match decides forwarding; AD and metric only decide which route enters the table.",
            },
            {
              id: "Floating static route = static route dengan AD lebih tinggi dari rute utama.",
              en: "A floating static route is a static route with a higher AD than the primary.",
            },
            {
              id: "Neighbor OSPF macet di EXSTART hampir selalu karena MTU berbeda.",
              en: "An OSPF neighbor stuck in EXSTART almost always means mismatched MTU.",
            },
            {
              id: "Pemilihan DR tidak preemptive, sedangkan HSRP bisa preemptive jika dikonfigurasi.",
              en: "DR election is not preemptive, while HSRP can be when configured.",
            },
            {
              id: "Naikkan reference bandwidth di semua router OSPF agar cost konsisten.",
              en: "Raise the reference bandwidth on every OSPF router so that costs stay consistent.",
            },
          ],
          lab: {
            title: { id: "OSPF, HSRP, dan floating static route", en: "OSPF, HSRP, and a floating static route" },
            goal: {
              id: "R1 dan R2 menjadi gateway redundan untuk LAN dengan virtual IP 10.10.10.1. R3 menghubungkan kantor ke dua ISP: ISP1 sebagai jalur utama dan ISP2 sebagai cadangan.",
              en: "R1 and R2 are redundant gateways for the LAN with virtual IP 10.10.10.1. R3 connects the office to two ISPs: ISP1 as primary and ISP2 as backup.",
            },
            topology: {
              height: 400,
              nodes: [
                {
                  name: "PC1",
                  type: "pc",
                  x: 90,
                  y: 200,
                  notes: ["10.10.10.50/24"],
                },
                {
                  name: "SW1",
                  type: "switch",
                  x: 235,
                  y: 200,
                  notes: [],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 385,
                  y: 75,
                  notes: ["HSRP active", "LAN: 10.10.10.2"],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 385,
                  y: 325,
                  notes: ["HSRP standby", "LAN: 10.10.10.3"],
                },
                {
                  name: "R3",
                  type: "router",
                  x: 575,
                  y: 200,
                  notes: ["Lo0: 3.3.3.3"],
                },
                {
                  name: "ISP1",
                  type: "cloud",
                  x: 715,
                  y: 65,
                  notes: ["203.0.113.1"],
                },
                {
                  name: "ISP2",
                  type: "cloud",
                  x: 715,
                  y: 335,
                  notes: ["198.51.100.1"],
                },
              ],
              links: [
                {
                  a: "PC1",
                  b: "SW1",
                },
                {
                  a: "SW1",
                  b: "R1",
                  bPort: "Gi0/0/0",
                },
                {
                  a: "SW1",
                  b: "R2",
                  bPort: "Gi0/0/0",
                },
                {
                  a: "R1",
                  b: "R3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/1",
                },
                {
                  a: "R2",
                  b: "R3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/2",
                },
                {
                  a: "R3",
                  b: "ISP1",
                  aPort: "Gi0/0/0",
                },
                {
                  a: "R3",
                  b: "ISP2",
                  aPort: "Gi0/0/3",
                },
              ],
              zones: [
                {
                  x: 300,
                  y: 10,
                  w: 340,
                  h: 380,
                  label: { id: "OSPF area 0", en: "OSPF area 0" },
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "interface Loopback0",
                  " ip address 1.1.1.1 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description LAN",
                  " ip address 10.10.10.2 255.255.255.0",
                  " standby version 2",
                  " standby 10 ip 10.10.10.1",
                  " standby 10 priority 110",
                  " standby 10 preempt",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3",
                  " ip address 10.0.13.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 1.1.1.1",
                  " auto-cost reference-bandwidth 100000",
                  " passive-interface GigabitEthernet0/0/0",
                  " network 1.1.1.1 0.0.0.0 area 0",
                  " network 10.10.10.0 0.0.0.255 area 0",
                  " network 10.0.13.0 0.0.0.3 area 0",
                ].join('\n'),
              },
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "interface Loopback0",
                  " ip address 2.2.2.2 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description LAN",
                  " ip address 10.10.10.3 255.255.255.0",
                  " standby version 2",
                  " standby 10 ip 10.10.10.1",
                  " standby 10 preempt",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3",
                  " ip address 10.0.23.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 2.2.2.2",
                  " auto-cost reference-bandwidth 100000",
                  " passive-interface GigabitEthernet0/0/0",
                  " network 2.2.2.2 0.0.0.0 area 0",
                  " network 10.10.10.0 0.0.0.255 area 0",
                  " network 10.0.23.0 0.0.0.3 area 0",
                ].join('\n'),
              },
              {
                device: "R3",
                code: [
                  "hostname R3",
                  "!",
                  "interface Loopback0",
                  " ip address 3.3.3.3 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To ISP1 (primary)",
                  " ip address 203.0.113.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R1",
                  " ip address 10.0.13.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description To R2",
                  " ip address 10.0.23.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/3",
                  " description To ISP2 (backup)",
                  " ip address 198.51.100.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 3.3.3.3",
                  " auto-cost reference-bandwidth 100000",
                  " network 3.3.3.3 0.0.0.0 area 0",
                  " network 10.0.13.0 0.0.0.3 area 0",
                  " network 10.0.23.0 0.0.0.3 area 0",
                  " default-information originate",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                  "ip route 0.0.0.0 0.0.0.0 198.51.100.1 5",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show ip ospf neighbor` di R3 menampilkan 1.1.1.1 dan 2.2.2.2 dengan state FULL.",
                en: "`show ip ospf neighbor` on R3 shows 1.1.1.1 and 2.2.2.2 in the FULL state.",
              },
              {
                id: "`show ip route ospf` di R1 dan R2 menampilkan O*E2 0.0.0.0/0 dari R3.",
                en: "`show ip route ospf` on R1 and R2 shows O*E2 0.0.0.0/0 from R3.",
              },
              {
                id: "Matikan Gi0/0/0 di R1. `show standby brief` di R2 berubah menjadi Active dan PC1 tetap terhubung.",
                en: "Shut down Gi0/0/0 on R1. `show standby brief` on R2 changes to Active and PC1 stays connected.",
              },
              {
                id: "Matikan Gi0/0/0 di R3. Default route harus berpindah ke 198.51.100.1 dengan AD 5.",
                en: "Shut down Gi0/0/0 on R3. The default route should move to 198.51.100.1 with AD 5.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Tabel berisi 10.0.0.0/8 (static), 10.1.0.0/16 (OSPF), dan 10.1.1.0/24 (RIP). Rute mana yang dipakai untuk 10.1.1.50?",
                en: "A table contains 10.0.0.0/8 (static), 10.1.0.0/16 (OSPF), and 10.1.1.0/24 (RIP). Which route is used for 10.1.1.50?",
              },
              options: [
                { id: "10.1.0.0/16 dari OSPF", en: "10.1.0.0/16 from OSPF" },
                { id: "10.1.1.0/24 dari RIP", en: "10.1.1.0/24 from RIP" },
                { id: "10.0.0.0/8 dari static", en: "10.0.0.0/8 from static" },
                { id: "Load balancing di ketiganya", en: "Load balancing across all three" },
              ],
              answer: 1,
              why: {
                id: "Saat meneruskan paket, prefix terpanjang menang. AD hanya dibandingkan antara rute dengan prefix yang sama persis.",
                en: "When forwarding, the longest prefix wins. AD is compared only between routes to the exact same prefix.",
              },
            },
            {
              q: {
                id: "Router mempelajari 172.16.0.0/16 dari OSPF dan EIGRP internal. Mana yang masuk ke routing table?",
                en: "A router learns 172.16.0.0/16 from both OSPF and internal EIGRP. Which enters the routing table?",
              },
              options: [
                { id: "EIGRP, karena AD 90 lebih rendah", en: "EIGRP, because AD 90 is lower" },
                { id: "Keduanya, dengan load balancing", en: "Both, with load balancing" },
                { id: "OSPF, karena AD 110 lebih tinggi", en: "OSPF, because AD 110 is higher" },
                { id: "OSPF, karena metric berbasis cost", en: "OSPF, because its metric is cost-based" },
              ],
              answer: 0,
              why: {
                id: "Untuk prefix yang sama, sumber dengan AD terendah dipilih. Metric antar protokol berbeda tidak dapat dibandingkan.",
                en: "For the same prefix, the source with the lowest AD is chosen. Metrics from different protocols cannot be compared.",
              },
            },
            {
              q: {
                id: "Rute utama dipelajari dari OSPF. Perintah mana yang membuat floating static route sebagai cadangan?",
                en: "The primary route is learned through OSPF. Which command creates a floating static backup?",
              },
              options: [
                { id: "ip route 10.5.0.0 255.255.0.0 10.0.9.2 130", en: "ip route 10.5.0.0 255.255.0.0 10.0.9.2 130" },
                { id: "ip route 10.5.0.0 255.255.0.0 10.0.9.2 1", en: "ip route 10.5.0.0 255.255.0.0 10.0.9.2 1" },
                { id: "ip route 10.5.0.0 255.255.0.0 10.0.9.2 100", en: "ip route 10.5.0.0 255.255.0.0 10.0.9.2 100" },
                { id: "ip route 10.5.0.0 255.255.0.0 10.0.9.2", en: "ip route 10.5.0.0 255.255.0.0 10.0.9.2" },
              ],
              answer: 0,
              why: {
                id: "AD static harus lebih tinggi dari OSPF (110). Nilai default 1 atau 100 akan mengalahkan OSPF sehingga rute langsung aktif.",
                en: "The static AD must be higher than OSPF's 110. The default of 1, or a value of 100, would beat OSPF and become active immediately.",
              },
            },
            {
              q: {
                id: "Apa arti [110/20] pada output show ip route?",
                en: "What does [110/20] mean in show ip route output?",
              },
              options: [
                { id: "Process 110 dan hop 20", en: "Process 110 and 20 hops" },
                { id: "AD 110 dan metric 20", en: "AD 110 and metric 20" },
                { id: "Metric 110 dan AD 20", en: "Metric 110 and AD 20" },
                { id: "Area 110 dan cost 20", en: "Area 110 and cost 20" },
              ],
              answer: 1,
              why: {
                id: "Format selalu [administrative distance/metric]. AD 110 menunjukkan rute berasal dari OSPF.",
                en: "The format is always [administrative distance/metric]. An AD of 110 identifies an OSPF route.",
              },
            },
            {
              q: {
                id: "Neighbor OSPF macet di state EXSTART. Apa penyebab yang paling mungkin?",
                en: "An OSPF neighbor is stuck in EXSTART. What is the most likely cause?",
              },
              options: [
                { id: "Hello timer berbeda", en: "Mismatched hello timers" },
                { id: "MTU interface berbeda", en: "Mismatched interface MTU" },
                { id: "Area ID berbeda", en: "Mismatched area IDs" },
                { id: "Password autentikasi berbeda", en: "Mismatched authentication keys" },
              ],
              answer: 1,
              why: {
                id: "Perbedaan timer, area, atau autentikasi mencegah neighbor terbentuk sejak awal. MTU baru diperiksa saat pertukaran Database Description.",
                en: "Timer, area, or authentication mismatches prevent the neighborship from the start. MTU is checked only during the Database Description exchange.",
              },
            },
            {
              q: {
                id: "Bagaimana OSPF memilih router ID jika tidak dikonfigurasi manual dan ada loopback aktif?",
                en: "How does OSPF choose a router ID when none is configured and loopbacks are up?",
              },
              options: [
                { id: "MAC address terendah pada router", en: "The lowest MAC address on the router" },
                { id: "IP tertinggi di antara interface fisik", en: "The highest IP among physical interfaces" },
                { id: "IP tertinggi di antara loopback", en: "The highest IP among the loopbacks" },
                { id: "IP terendah di antara loopback", en: "The lowest IP among the loopbacks" },
              ],
              answer: 2,
              why: {
                id: "Urutannya: router-id manual, lalu IP loopback tertinggi, lalu IP interface aktif tertinggi.",
                en: "The order is: manual router-id, then the highest loopback IP, then the highest active interface IP.",
              },
            },
            {
              q: {
                id: "Dengan reference bandwidth default, berapa cost OSPF untuk interface 1 Gbps?",
                en: "With the default reference bandwidth, what is the OSPF cost of a 1 Gbps interface?",
              },
              options: [
                { id: "0", en: "0" },
                { id: "100", en: "100" },
                { id: "10", en: "10" },
                { id: "1", en: "1" },
              ],
              answer: 3,
              why: {
                id: "100 Mbps dibagi 1000 Mbps menghasilkan 0,1 yang dibulatkan menjadi 1. FastEthernet juga 1, jadi reference bandwidth perlu dinaikkan.",
                en: "100 Mbps divided by 1000 Mbps is 0.1, which is set to the minimum of 1. FastEthernet is also 1, which is why the reference bandwidth should be raised.",
              },
            },
            {
              q: {
                id: "Router dengan OSPF priority 0 pada segmen Ethernet akan menjadi apa?",
                en: "What role does a router with OSPF priority 0 take on an Ethernet segment?",
              },
              options: [
                { id: "DROTHER", en: "DROTHER" },
                { id: "ABR", en: "ABR" },
                { id: "DR", en: "DR" },
                { id: "BDR", en: "BDR" },
              ],
              answer: 0,
              why: {
                id: "Priority 0 mengecualikan router dari pemilihan DR dan BDR, jadi ia selalu DROTHER.",
                en: "Priority 0 excludes the router from the DR and BDR election, so it is always a DROTHER.",
              },
            },
            {
              q: {
                id: "DR sudah terpilih. Router baru dengan priority lebih tinggi bergabung. Apa yang terjadi?",
                en: "A DR is already elected. A new router with a higher priority joins. What happens?",
              },
              options: [
                { id: "Semua adjacency di segmen direset", en: "All adjacencies on the segment reset" },
                { id: "DR lama tetap bertugas", en: "The existing DR keeps its role" },
                { id: "Router baru menggantikan BDR", en: "The new router replaces the BDR" },
                { id: "Router baru langsung menjadi DR", en: "The new router becomes DR at once" },
              ],
              answer: 1,
              why: {
                id: "Pemilihan DR tidak preemptive. Router baru hanya bisa menjadi DR setelah DR dan BDR yang ada turun atau proses OSPF direset.",
                en: "DR election is not preemptive. The new router can take the role only after the current DR and BDR fail or OSPF is reset.",
              },
            },
            {
              q: {
                id: "Alamat multicast apa yang dipakai semua router OSPFv2 untuk hello di segmen broadcast?",
                en: "Which multicast address do OSPFv2 routers use for hellos on a broadcast segment?",
              },
              options: [
                { id: "224.0.0.6", en: "224.0.0.6" },
                { id: "224.0.0.2", en: "224.0.0.2" },
                { id: "224.0.0.10", en: "224.0.0.10" },
                { id: "224.0.0.5", en: "224.0.0.5" },
              ],
              answer: 3,
              why: {
                id: "224.0.0.5 adalah AllSPFRouters. 224.0.0.6 untuk DR dan BDR, 224.0.0.10 untuk EIGRP, dan 224.0.0.2 untuk semua router.",
                en: "224.0.0.5 is AllSPFRouters. 224.0.0.6 is for the DR and BDR, 224.0.0.10 for EIGRP, and 224.0.0.2 for all routers.",
              },
            },
            {
              q: { id: "Apa efek passive-interface pada OSPF?", en: "What is the effect of passive-interface in OSPF?" },
              options: [
                { id: "Interface dimatikan secara administratif", en: "The interface is administratively shut down" },
                { id: "Interface hanya menerima default route", en: "The interface accepts only a default route" },
                { id: "Subnet diiklankan tetapi hello tidak dikirim", en: "The subnet is advertised but no hellos are sent" },
                {
                  id: "Hello dikirim tetapi subnet tidak diiklankan",
                  en: "Hellos are sent but the subnet is not advertised",
                },
              ],
              answer: 2,
              why: {
                id: "Passive interface cocok untuk LAN pengguna: jaringannya tetap dikenal, tetapi tidak ada adjacency yang bisa dibentuk dari sana.",
                en: "Passive interfaces suit user LANs: the network stays reachable, but no adjacency can form there.",
              },
            },
            {
              q: {
                id: "Router HSRP utama pulih setelah gangguan tetapi tetap standby. Apa yang kurang?",
                en: "The primary HSRP router recovers from a failure but stays standby. What is missing?",
              },
              options: [
                { id: "standby track", en: "standby track" },
                { id: "standby preempt", en: "standby preempt" },
                { id: "standby version 2", en: "standby version 2" },
                { id: "standby authentication", en: "standby authentication" },
              ],
              answer: 1,
              why: {
                id: "Tanpa preempt, router dengan priority lebih tinggi tidak merebut kembali peran active selama router active masih hidup.",
                en: "Without preempt, a higher-priority router does not reclaim the active role while the current active router is still up.",
              },
            },
            {
              q: { id: "Berapa default priority HSRP?", en: "What is the default HSRP priority?" },
              options: [
                { id: "255", en: "255" },
                { id: "110", en: "110" },
                { id: "1", en: "1" },
                { id: "100", en: "100" },
              ],
              answer: 3,
              why: {
                id: "Default HSRP adalah 100 dengan rentang 0 sampai 255. Nilai tertinggi menjadi active, dan IP tertinggi memecah seri.",
                en: "The HSRP default is 100 within a range of 0 to 255. The highest value becomes active, and the highest IP breaks ties.",
              },
            },
            {
              q: {
                id: "Alamat apa yang harus dipakai host sebagai default gateway dalam jaringan HSRP?",
                en: "Which address should hosts use as the default gateway in an HSRP network?",
              },
              options: [
                { id: "IP loopback router active", en: "The active router's loopback IP" },
                { id: "IP fisik router standby", en: "The standby router's physical IP" },
                { id: "IP fisik router active", en: "The active router's physical IP" },
                { id: "Virtual IP grup HSRP", en: "The HSRP group's virtual IP" },
              ],
              answer: 3,
              why: {
                id: "Virtual IP selalu dijawab oleh router active saat ini, jadi host tidak perlu mengubah gateway saat failover.",
                en: "The virtual IP is always answered by the current active router, so hosts need no change during a failover.",
              },
            },
            {
              q: {
                id: "Perintah network 192.168.4.0 0.0.3.255 area 0 mencakup rentang apa?",
                en: "Which range does network 192.168.4.0 0.0.3.255 area 0 match?",
              },
              options: [
                { id: "192.168.4.0 sampai 192.168.4.255", en: "192.168.4.0 to 192.168.4.255" },
                { id: "192.168.3.0 sampai 192.168.4.255", en: "192.168.3.0 to 192.168.4.255" },
                { id: "192.168.4.0 sampai 192.168.8.255", en: "192.168.4.0 to 192.168.8.255" },
                { id: "192.168.4.0 sampai 192.168.7.255", en: "192.168.4.0 to 192.168.7.255" },
              ],
              answer: 3,
              why: {
                id: "Wildcard 0.0.3.255 setara dengan mask /22, yang mencakup empat blok /24 mulai dari 192.168.4.0.",
                en: "Wildcard 0.0.3.255 equals a /22 mask, covering four /24 blocks starting at 192.168.4.0.",
              },
            },
            {
              q: { id: "Apa arti kode L pada show ip route?", en: "What does the L code mean in show ip route?" },
              options: [
                { id: "Rute yang dipelajari dari LISP", en: "A route learned from LISP" },
                { id: "Rute dengan load balancing", en: "A load-balanced route" },
                { id: "Alamat IP interface router itu sendiri", en: "The router's own interface IP address" },
                { id: "Rute yang bocor dari VRF lain", en: "A route leaked from another VRF" },
              ],
              answer: 2,
              why: {
                id: "L berarti local, yaitu host route /32 (atau /128) untuk IP milik interface. LISP memakai kode huruf kecil l.",
                en: "L means local, a /32 (or /128) host route for the interface's own IP. LISP uses a lowercase l.",
              },
            },
            {
              q: {
                id: "Static route IPv6 memakai next hop fe80::2. Apa lagi yang wajib disebutkan?",
                en: "An IPv6 static route uses next hop fe80::2. What else must be specified?",
              },
              options: [
                { id: "Interface keluar", en: "The exit interface" },
                { id: "Area OSPF", en: "The OSPF area" },
                { id: "MAC address tetangga", en: "The neighbor's MAC address" },
                { id: "Router ID tetangga", en: "The neighbor's router ID" },
              ],
              answer: 0,
              why: {
                id: "Link-local bisa sama di banyak link, jadi router perlu tahu interface mana yang dimaksud.",
                en: "Link-local addresses can repeat on many links, so the router must know which interface is meant.",
              },
            },
            {
              q: {
                id: "Dua router OSPF berstatus 2WAY satu sama lain di segmen Ethernet dengan 5 router. Apa artinya?",
                en: "Two OSPF routers show 2WAY with each other on an Ethernet segment with 5 routers. What does it mean?",
              },
              options: [
                { id: "Salah satunya adalah DR", en: "One of them is the DR" },
                { id: "MTU keduanya berbeda", en: "Their MTUs do not match" },
                { id: "Keduanya DROTHER, dan ini normal", en: "Both are DROTHERs, and this is normal" },
                { id: "Hello hanya terlihat satu arah", en: "Hellos are seen in one direction only" },
              ],
              answer: 2,
              why: {
                id: "DROTHER hanya membentuk adjacency FULL dengan DR dan BDR. Hello satu arah akan menampilkan state INIT.",
                en: "DROTHERs form FULL adjacencies only with the DR and BDR. One-way hellos would show the INIT state.",
              },
            },
            {
              q: {
                id: "Default route OSPF ingin dibagikan oleh router tepi yang sudah punya static default. Perintah mana yang dipakai?",
                en: "An edge router with a static default route must share it in OSPF. Which command does this?",
              },
              options: [
                { id: "default-information originate", en: "default-information originate" },
                { id: "ip default-gateway", en: "ip default-gateway" },
                { id: "redistribute connected", en: "redistribute connected" },
                { id: "passive-interface default", en: "passive-interface default" },
              ],
              answer: 0,
              why: {
                id: "Perintah ini mengiklankan 0.0.0.0/0 sebagai external route jika default route ada di tabel. ip default-gateway hanya untuk perangkat tanpa ip routing.",
                en: "It advertises 0.0.0.0/0 as an external route when a default exists in the table. ip default-gateway is only for devices without IP routing.",
              },
            },
            {
              q: {
                id: "Protokol first-hop redundancy mana yang membagi beban antar host dalam satu grup?",
                en: "Which first-hop redundancy protocol balances load across hosts within one group?",
              },
              options: [
                { id: "HSRP", en: "HSRP" },
                { id: "VRRP", en: "VRRP" },
                { id: "GLBP", en: "GLBP" },
                { id: "STP", en: "STP" },
              ],
              answer: 2,
              why: {
                id: "GLBP memberi virtual MAC yang berbeda kepada host melalui AVG, sehingga beberapa router meneruskan trafik sekaligus.",
                en: "GLBP hands out different virtual MACs through the AVG, so several routers forward traffic at the same time.",
              },
            },
          ],
        },
        {
          id: "ccna-4",
          title: { id: "IP Services, Security, dan Automation", en: "IP Services, Security, and Automation" },
          summary: {
            id: "Layanan yang membuat jaringan bisa dipakai sehari-hari, kontrol akses untuk melindunginya, dan dasar otomasi untuk mengelolanya.",
            en: "The services that make a network usable day to day, the access controls that protect it, and the automation basics that manage it.",
          },
          sections: [
            {
              title: { id: "NAT, DHCP, dan DNS", en: "NAT, DHCP, and DNS" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "NAT mengganti alamat saat paket melintasi batas jaringan. **Inside local** adalah alamat asli host internal, **inside global** adalah alamat publik yang mewakilinya. **PAT** (NAT overload) membedakan banyak host di balik satu IP publik memakai nomor port.",
                    en: "NAT rewrites addresses as packets cross a network boundary. **Inside local** is the internal host's real address, and **inside global** is the public address that represents it. **PAT** (NAT overload) separates many hosts behind one public IP by port number.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Jenis NAT", en: "Types of NAT" },
                  head: [
                    { id: "Jenis", en: "Type" },
                    { id: "Pemetaan", en: "Mapping" },
                    { id: "Contoh pemakaian", en: "Typical use" },
                  ],
                  rows: [
                    [
                      { id: "Static NAT", en: "Static NAT" },
                      { id: "1 ke 1, tetap", en: "1 to 1, permanent" },
                      { id: "Server yang diakses dari luar", en: "A server reached from outside" },
                    ],
                    [
                      { id: "Dynamic NAT", en: "Dynamic NAT" },
                      { id: "1 ke 1, dari pool", en: "1 to 1, from a pool" },
                      { id: "Host yang butuh IP publik sementara", en: "Hosts needing a temporary public IP" },
                    ],
                    [
                      { id: "PAT", en: "PAT" },
                      { id: "Banyak ke 1", en: "Many to 1" },
                      { id: "Akses internet kantor", en: "Office internet access" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "PAT dan DHCP server dalam satu router", en: "PAT and a DHCP server on one router" },
                  code: [
                    "R1(config)# access-list 1 permit 10.10.0.0 0.0.255.255",
                    "R1(config)# ip nat inside source list 1 interface GigabitEthernet0/0/0 overload",
                    "R1(config)# interface GigabitEthernet0/0/0",
                    "R1(config-if)# ip nat outside",
                    "R1(config)# interface GigabitEthernet0/0/1",
                    "R1(config-if)# ip nat inside",
                    "!",
                    "R1(config)# ip dhcp excluded-address 10.10.10.1 10.10.10.20",
                    "R1(config)# ip dhcp pool STAFF",
                    "R1(dhcp-config)# network 10.10.10.0 255.255.255.0",
                    "R1(dhcp-config)# default-router 10.10.10.1",
                    "R1(dhcp-config)# dns-server 10.10.1.53",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "DHCP berjalan dalam empat langkah **DORA**: Discover, Offer, Request, Acknowledge. Discover adalah broadcast, jadi jika server berada di subnet lain, pasang `ip helper-address` di interface yang menghadap klien. DNS menerjemahkan nama: record **A** untuk IPv4, **AAAA** untuk IPv6, **CNAME** untuk alias, dan **PTR** untuk pencarian balik.",
                    en: "DHCP runs in four **DORA** steps: Discover, Offer, Request, Acknowledge. Discover is a broadcast, so when the server is in another subnet, put `ip helper-address` on the client-facing interface. DNS resolves names: **A** records for IPv4, **AAAA** for IPv6, **CNAME** for aliases, and **PTR** for reverse lookups.",
                  },
                },
              ],
            },
            {
              title: { id: "NTP, SNMP, Syslog, dan QoS", en: "NTP, SNMP, Syslog, and QoS" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**NTP** menyamakan jam agar log dan sertifikat dapat dipercaya; stratum lebih rendah berarti lebih dekat ke sumber waktu. **SNMP** membaca status perangkat (GET) dan mengirim notifikasi (trap atau inform). Pakai SNMPv3 dengan `priv` karena versi 1 dan 2c mengirim community string sebagai teks biasa.",
                    en: "**NTP** aligns clocks so that logs and certificates can be trusted; a lower stratum is closer to the time source. **SNMP** reads device state (GET) and sends notifications (traps or informs). Use SNMPv3 with `priv`, because versions 1 and 2c send the community string in clear text.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Tingkat severity syslog", en: "Syslog severity levels" },
                  head: [
                    { id: "Level", en: "Level" },
                    { id: "Nama", en: "Name" },
                    { id: "Contoh", en: "Example" },
                  ],
                  rows: [
                    [
                      { id: "0", en: "0" },
                      { id: "Emergency", en: "Emergency" },
                      { id: "Sistem tidak dapat dipakai", en: "System unusable" },
                    ],
                    [
                      { id: "1", en: "1" },
                      { id: "Alert", en: "Alert" },
                      { id: "Perlu tindakan segera", en: "Immediate action needed" },
                    ],
                    [
                      { id: "2", en: "2" },
                      { id: "Critical", en: "Critical" },
                      { id: "Kondisi kritis", en: "Critical condition" },
                    ],
                    [
                      { id: "3", en: "3" },
                      { id: "Error", en: "Error" },
                      { id: "Interface down (LINK-3-UPDOWN)", en: "Interface down (LINK-3-UPDOWN)" },
                    ],
                    [
                      { id: "4", en: "4" },
                      { id: "Warning", en: "Warning" },
                      { id: "Kondisi peringatan", en: "Warning condition" },
                    ],
                    [
                      { id: "5", en: "5" },
                      { id: "Notification", en: "Notification" },
                      { id: "LINEPROTO-5-UPDOWN", en: "LINEPROTO-5-UPDOWN" },
                    ],
                    [
                      { id: "6", en: "6" },
                      { id: "Informational", en: "Informational" },
                      { id: "ACL log", en: "ACL log" },
                    ],
                    [
                      { id: "7", en: "7" },
                      { id: "Debugging", en: "Debugging" },
                      { id: "Output debug", en: "Debug output" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**QoS per-hop behavior (PHB)** adalah perlakuan tiap router terhadap paket: klasifikasi dan marking, queuing, congestion avoidance, lalu policing atau shaping. **EF** (DSCP 46) untuk suara, **AF** untuk data penting, dan **BE** untuk sisanya. **Policing** membuang kelebihan trafik, sedangkan **shaping** menundanya di buffer.",
                    en: "**QoS per-hop behavior (PHB)** is how each router treats a packet: classification and marking, queuing, congestion avoidance, then policing or shaping. **EF** (DSCP 46) is for voice, **AF** for important data, and **BE** for the rest. **Policing** drops excess traffic, while **shaping** delays it in a buffer.",
                  },
                },
              ],
            },
            {
              title: { id: "ACL dan keamanan Layer 2", en: "ACLs and Layer 2 security" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "ACL dibaca dari atas ke bawah dan berhenti di kecocokan pertama. Di akhir selalu ada **implicit deny**. **Standard ACL** (1-99, 1300-1999) hanya memeriksa sumber, jadi tempatkan dekat tujuan. **Extended ACL** (100-199, 2000-2699) memeriksa sumber, tujuan, protokol, dan port, jadi tempatkan dekat sumber.",
                    en: "ACLs are read top to bottom and stop at the first match. An **implicit deny** always sits at the end. A **standard ACL** (1-99, 1300-1999) checks the source only, so place it near the destination. An **extended ACL** (100-199, 2000-2699) checks source, destination, protocol, and port, so place it near the source.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Extended ACL dan port security", en: "An extended ACL and port security" },
                  code: [
                    "R1(config)# ip access-list extended GUEST-IN",
                    "R1(config-ext-nacl)# permit udp any any eq 53",
                    "R1(config-ext-nacl)# deny ip any 10.0.0.0 0.255.255.255 log",
                    "R1(config-ext-nacl)# permit ip any any",
                    "R1(config)# interface GigabitEthernet0/0/2",
                    "R1(config-if)# ip access-group GUEST-IN in",
                    "!",
                    "SW1(config)# interface GigabitEthernet1/0/7",
                    "SW1(config-if)# switchport mode access",
                    "SW1(config-if)# switchport port-security",
                    "SW1(config-if)# switchport port-security maximum 2",
                    "SW1(config-if)# switchport port-security mac-address sticky",
                    "SW1(config-if)# switchport port-security violation restrict",
                  ].join('\n'),
                },
                {
                  type: "table",
                  caption: { id: "Mode violation pada port security", en: "Port security violation modes" },
                  head: [
                    { id: "Mode", en: "Mode" },
                    { id: "Buang trafik", en: "Drops traffic" },
                    { id: "Log dan counter", en: "Log and counter" },
                    { id: "Matikan port", en: "Shuts port" },
                  ],
                  rows: [
                    [
                      { id: "protect", en: "protect" },
                      { id: "Ya", en: "Yes" },
                      { id: "Tidak", en: "No" },
                      { id: "Tidak", en: "No" },
                    ],
                    [
                      { id: "restrict", en: "restrict" },
                      { id: "Ya", en: "Yes" },
                      { id: "Ya", en: "Yes" },
                      { id: "Tidak", en: "No" },
                    ],
                    [
                      { id: "shutdown (default)", en: "shutdown (default)" },
                      { id: "Ya", en: "Yes" },
                      { id: "Ya", en: "Yes" },
                      { id: "Ya, err-disabled", en: "Yes, err-disabled" },
                    ],
                  ],
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "**DHCP snooping** hanya menerima balasan DHCP server dari trusted port.",
                      en: "**DHCP snooping** accepts DHCP server replies only from trusted ports.",
                    },
                    {
                      id: "**Dynamic ARP Inspection** mencocokkan ARP dengan tabel DHCP snooping untuk mencegah ARP spoofing.",
                      en: "**Dynamic ARP Inspection** checks ARP against the DHCP snooping table to stop ARP spoofing.",
                    },
                  ],
                },
              ],
            },
            {
              title: { id: "Otomasi: REST API, JSON, dan Ansible", en: "Automation: REST APIs, JSON, and Ansible" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Pada jaringan berbasis controller, **southbound API** (NETCONF, OpenFlow) menghubungkan controller ke perangkat, sedangkan **northbound API** (umumnya REST) menghubungkan controller ke aplikasi. REST memetakan CRUD ke HTTP: POST = create, GET = read, PUT/PATCH = update, DELETE = delete.",
                    en: "In controller-based networks, **southbound APIs** (NETCONF, OpenFlow) connect the controller to devices, while **northbound APIs** (usually REST) connect it to applications. REST maps CRUD to HTTP: POST = create, GET = read, PUT/PATCH = update, DELETE = delete.",
                  },
                },
                {
                  type: "code",
                  lang: "json",
                  title: { id: "Objek JSON untuk satu interface", en: "A JSON object for one interface" },
                  code: [
                    "{",
                    "  \"interface\": {",
                    "    \"name\": \"GigabitEthernet1/0/5\",",
                    "    \"enabled\": true,",
                    "    \"vlan\": 10,",
                    "    \"neighbors\": [\"SW2\", \"SW3\"]",
                    "  }",
                    "}",
                  ].join('\n'),
                },
                {
                  type: "code",
                  lang: "yaml",
                  title: { id: "Playbook Ansible: agentless, lewat SSH", en: "An Ansible playbook: agentless, over SSH" },
                  code: [
                    "- name: Configure NTP on all switches",
                    "  hosts: switches",
                    "  gather_facts: false",
                    "  tasks:",
                    "    - name: Set the NTP server",
                    "      cisco.ios.ios_config:",
                    "        lines:",
                    "          - ntp server 10.10.1.123",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show ip nat translations",
              note: {
                id: "Pasangan inside local dan inside global yang aktif.",
                en: "Active inside local and inside global pairs.",
              },
            },
            {
              cmd: "show ip dhcp binding",
              note: { id: "Alamat yang sudah dipinjamkan ke klien.", en: "Addresses leased to clients." },
            },
            {
              cmd: "show ntp status",
              note: {
                id: "Harus tertulis \"Clock is synchronized\" beserta stratum.",
                en: "Should read \"Clock is synchronized\" with a stratum.",
              },
            },
            {
              cmd: "show access-lists",
              note: {
                id: "Jumlah hit per baris; baris yang tidak pernah naik mungkin salah urutan.",
                en: "Hit counts per line; a line that never increments may be in the wrong order.",
              },
            },
            {
              cmd: "show port-security interface Gi1/0/7",
              note: { id: "Status port, jumlah MAC, dan violation count.", en: "Port status, MAC count, and violation count." },
            },
            {
              cmd: "show ip dhcp snooping binding",
              note: {
                id: "Tabel MAC, IP, VLAN, dan port yang dipakai DAI.",
                en: "The MAC, IP, VLAN, and port table that DAI relies on.",
              },
            },
          ],
          takeaways: [
            {
              id: "PAT memakai nomor port agar banyak host berbagi satu IP publik.",
              en: "PAT uses port numbers so many hosts can share one public IP.",
            },
            {
              id: "DHCP relay (ip helper-address) dipasang di interface yang menghadap klien.",
              en: "DHCP relay (ip helper-address) goes on the client-facing interface.",
            },
            {
              id: "Severity syslog 0 paling serius, 7 paling rinci.",
              en: "Syslog severity 0 is the most serious and 7 the most detailed.",
            },
            {
              id: "Extended ACL dekat sumber, standard ACL dekat tujuan, implicit deny di akhir.",
              en: "Extended ACLs near the source, standard ACLs near the destination, implicit deny at the end.",
            },
            {
              id: "Ansible agentless dan memakai YAML; REST API umumnya bertukar JSON.",
              en: "Ansible is agentless and uses YAML; REST APIs usually exchange JSON.",
            },
          ],
          lab: {
            title: {
              id: "Kantor kecil: PAT, DHCP, ACL, dan keamanan access port",
              en: "Small office: PAT, DHCP, ACLs, and access port security",
            },
            goal: {
              id: "R1 memberi alamat DHCP dan akses internet untuk staf dan tamu. ACL mencegah tamu mencapai jaringan internal. SW1 melindungi port staf dengan port security, DHCP snooping, dan DAI.",
              en: "R1 provides DHCP addresses and internet access for staff and guests. An ACL keeps guests out of internal networks. SW1 protects staff ports with port security, DHCP snooping, and DAI.",
            },
            topology: {
              height: 380,
              nodes: [
                {
                  name: "PC1",
                  type: "pc",
                  x: 85,
                  y: 65,
                  notes: ["DHCP"],
                },
                {
                  name: "SRV1",
                  type: "server",
                  x: 85,
                  y: 190,
                  notes: ["10.10.10.10", "NTP + syslog"],
                },
                {
                  name: "SW1",
                  type: "switch",
                  x: 285,
                  y: 125,
                  notes: ["VLAN 10"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 500,
                  y: 125,
                  notes: [],
                },
                {
                  name: "INET",
                  type: "cloud",
                  x: 710,
                  y: 125,
                  notes: ["203.0.113.1"],
                },
                {
                  name: "GUEST",
                  type: "pc",
                  x: 500,
                  y: 320,
                  notes: ["10.99.0.0/24, DHCP"],
                },
              ],
              links: [
                {
                  a: "PC1",
                  b: "SW1",
                  bPort: "Gi1/0/7",
                },
                {
                  a: "SRV1",
                  b: "SW1",
                  bPort: "Gi1/0/10",
                },
                {
                  a: "SW1",
                  b: "R1",
                  aPort: "Gi1/0/24",
                  bPort: "Gi0/0/1",
                },
                {
                  a: "R1",
                  b: "INET",
                  aPort: "Gi0/0/0",
                  net: ".0/30",
                },
                {
                  a: "R1",
                  b: "GUEST",
                  aPort: "Gi0/0/2",
                  net: "10.99.0.1/24",
                },
              ],
              zones: [
                {
                  x: 8,
                  y: 10,
                  w: 372,
                  h: 240,
                  label: { id: "Staf: 10.10.10.0/24", en: "Staff: 10.10.10.0/24" },
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "service timestamps log datetime msec",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description Internet",
                  " ip address 203.0.113.2 255.255.255.252",
                  " ip nat outside",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description Staff LAN",
                  " ip address 10.10.10.1 255.255.255.0",
                  " ip nat inside",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description Guest LAN",
                  " ip address 10.99.0.1 255.255.255.0",
                  " ip nat inside",
                  " ip access-group GUEST-IN in",
                  " no shutdown",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                  "!",
                  "access-list 1 permit 10.10.10.0 0.0.0.255",
                  "access-list 1 permit 10.99.0.0 0.0.0.255",
                  "ip nat inside source list 1 interface GigabitEthernet0/0/0 overload",
                  "!",
                  "ip dhcp excluded-address 10.10.10.1 10.10.10.20",
                  "ip dhcp excluded-address 10.99.0.1 10.99.0.10",
                  "ip dhcp pool STAFF",
                  " network 10.10.10.0 255.255.255.0",
                  " default-router 10.10.10.1",
                  " dns-server 9.9.9.9",
                  "ip dhcp pool GUEST",
                  " network 10.99.0.0 255.255.255.0",
                  " default-router 10.99.0.1",
                  " dns-server 9.9.9.9",
                  "!",
                  "ip access-list extended GUEST-IN",
                  " permit udp any eq bootpc any eq bootps",
                  " permit udp any host 9.9.9.9 eq domain",
                  " deny   ip any 10.0.0.0 0.255.255.255 log",
                  " permit ip 10.99.0.0 0.0.0.255 any",
                  "!",
                  "ntp server 10.10.10.10",
                  "logging host 10.10.10.10",
                  "logging trap notifications",
                ].join('\n'),
              },
              {
                device: "SW1",
                code: [
                  "hostname SW1",
                  "!",
                  "vlan 10",
                  " name STAFF",
                  "!",
                  "ip dhcp snooping",
                  "ip dhcp snooping vlan 10",
                  "no ip dhcp snooping information option",
                  "ip arp inspection vlan 10",
                  "!",
                  "arp access-list STATIC-HOSTS",
                  " permit ip host 10.10.10.10 mac host 0050.56ab.0010",
                  "ip arp inspection filter STATIC-HOSTS vlan 10",
                  "!",
                  "interface GigabitEthernet1/0/7",
                  " description PC1",
                  " switchport mode access",
                  " switchport access vlan 10",
                  " switchport port-security",
                  " switchport port-security maximum 2",
                  " switchport port-security mac-address sticky",
                  " switchport port-security violation restrict",
                  " spanning-tree portfast",
                  " spanning-tree bpduguard enable",
                  "!",
                  "interface GigabitEthernet1/0/10",
                  " description SRV1",
                  " switchport mode access",
                  " switchport access vlan 10",
                  " spanning-tree portfast",
                  "!",
                  "interface GigabitEthernet1/0/24",
                  " description Uplink to R1",
                  " switchport mode access",
                  " switchport access vlan 10",
                  " ip dhcp snooping trust",
                  " ip arp inspection trust",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show ip dhcp binding` di R1 menampilkan alamat untuk PC1 dan GUEST.",
                en: "`show ip dhcp binding` on R1 lists addresses for PC1 and GUEST.",
              },
              {
                id: "Buka situs dari PC1, lalu periksa `show ip nat translations` di R1.",
                en: "Open a website from PC1, then check `show ip nat translations` on R1.",
              },
              {
                id: "Ping dari GUEST ke 10.10.10.10 harus gagal, dan hitungan baris deny di `show access-lists GUEST-IN` bertambah.",
                en: "A ping from GUEST to 10.10.10.10 should fail, and the deny counter in `show access-lists GUEST-IN` increases.",
              },
              {
                id: "MAC SRV1 di ACL ARP hanyalah contoh. Ganti dengan MAC server Anda agar DAI tidak memblokirnya.",
                en: "SRV1's MAC in the ARP ACL is an example. Replace it with your server's MAC so DAI does not block it.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Jenis NAT apa yang membuat 200 host berbagi satu alamat IP publik?",
                en: "Which type of NAT lets 200 hosts share one public IP address?",
              },
              options: [
                { id: "PAT", en: "PAT" },
                { id: "NAT64", en: "NAT64" },
                { id: "Static NAT", en: "Static NAT" },
                { id: "Dynamic NAT", en: "Dynamic NAT" },
              ],
              answer: 0,
              why: {
                id: "PAT membedakan sesi memakai nomor port sumber. Static dan dynamic NAT membutuhkan satu IP publik untuk setiap host yang aktif.",
                en: "PAT separates sessions by source port. Static and dynamic NAT need one public IP per active host.",
              },
            },
            {
              q: {
                id: "Dalam istilah NAT, alamat 10.1.1.5 milik PC internal disebut apa?",
                en: "In NAT terms, what is the address 10.1.1.5 of an internal PC called?",
              },
              options: [
                { id: "Inside local", en: "Inside local" },
                { id: "Outside global", en: "Outside global" },
                { id: "Outside local", en: "Outside local" },
                { id: "Inside global", en: "Inside global" },
              ],
              answer: 0,
              why: {
                id: "Inside local adalah alamat host internal seperti terlihat dari dalam. Alamat publik hasil terjemahannya adalah inside global.",
                en: "Inside local is the internal host's address as seen from inside. The translated public address is inside global.",
              },
            },
            {
              q: {
                id: "DHCP server berada di subnet lain. Di mana ip helper-address dipasang?",
                en: "The DHCP server is in another subnet. Where does ip helper-address go?",
              },
              options: [
                { id: "Interface router yang menghadap klien", en: "The router interface facing the clients" },
                { id: "Interface router yang menghadap server", en: "The router interface facing the server" },
                { id: "Port trunk di antara dua switch", en: "The trunk port between two switches" },
                { id: "Access port tempat klien terhubung", en: "The access port where the client connects" },
              ],
              answer: 0,
              why: {
                id: "Router harus menerima broadcast Discover di interface klien lalu mengubahnya menjadi unicast ke server.",
                en: "The router must receive the Discover broadcast on the client interface and turn it into unicast toward the server.",
              },
            },
            {
              q: { id: "Urutan pesan DHCP yang benar adalah?", en: "What is the correct order of DHCP messages?" },
              options: [
                { id: "Request, Offer, Discover, Acknowledge", en: "Request, Offer, Discover, Acknowledge" },
                { id: "Discover, Request, Offer, Acknowledge", en: "Discover, Request, Offer, Acknowledge" },
                { id: "Offer, Discover, Acknowledge, Request", en: "Offer, Discover, Acknowledge, Request" },
                { id: "Discover, Offer, Request, Acknowledge", en: "Discover, Offer, Request, Acknowledge" },
              ],
              answer: 3,
              why: {
                id: "Singkatannya DORA. Klien mencari server, menerima tawaran, memintanya, lalu server mengonfirmasi.",
                en: "The acronym is DORA. The client looks for a server, receives an offer, requests it, and the server confirms.",
              },
            },
            {
              q: {
                id: "Record DNS apa yang memetakan nama ke alamat IPv6?",
                en: "Which DNS record maps a name to an IPv6 address?",
              },
              options: [
                { id: "A", en: "A" },
                { id: "AAAA", en: "AAAA" },
                { id: "PTR", en: "PTR" },
                { id: "CNAME", en: "CNAME" },
              ],
              answer: 1,
              why: {
                id: "AAAA menyimpan IPv6 dan A menyimpan IPv4. CNAME adalah alias dan PTR untuk pencarian dari IP ke nama.",
                en: "AAAA holds IPv6 and A holds IPv4. CNAME is an alias and PTR maps an IP back to a name.",
              },
            },
            {
              q: {
                id: "Pesan %LINEPROTO-5-UPDOWN memiliki severity apa?",
                en: "What severity is the message %LINEPROTO-5-UPDOWN?",
              },
              options: [
                { id: "Error", en: "Error" },
                { id: "Notification", en: "Notification" },
                { id: "Warning", en: "Warning" },
                { id: "Informational", en: "Informational" },
              ],
              answer: 1,
              why: {
                id: "Angka 5 adalah Notification. Error adalah 3, Warning 4, dan Informational 6.",
                en: "The digit 5 is Notification. Error is 3, Warning is 4, and Informational is 6.",
              },
            },
            {
              q: {
                id: "Perangkat diset logging trap 4. Pesan level mana yang dikirim ke syslog server?",
                en: "A device is set to logging trap 4. Which message levels go to the syslog server?",
              },
              options: [
                { id: "0 sampai 7", en: "0 to 7" },
                { id: "Hanya 4", en: "Only 4" },
                { id: "0 sampai 4", en: "0 to 4" },
                { id: "4 sampai 7", en: "4 to 7" },
              ],
              answer: 2,
              why: {
                id: "Pengaturan level mencakup level itu dan semua yang lebih serius, yaitu yang angkanya lebih kecil.",
                en: "Setting a level includes that level and everything more severe, meaning lower numbers.",
              },
            },
            {
              q: {
                id: "Versi SNMP mana yang menyediakan autentikasi dan enkripsi?",
                en: "Which SNMP version provides authentication and encryption?",
              },
              options: [
                { id: "Semua versi SNMP", en: "All SNMP versions" },
                { id: "SNMPv1", en: "SNMPv1" },
                { id: "SNMPv3", en: "SNMPv3" },
                { id: "SNMPv2c", en: "SNMPv2c" },
              ],
              answer: 2,
              why: {
                id: "SNMPv3 dengan level authPriv mengautentikasi dan mengenkripsi pesan. Versi 1 dan 2c hanya memakai community string teks biasa.",
                en: "SNMPv3 at the authPriv level authenticates and encrypts messages. Versions 1 and 2c rely on a clear-text community string.",
              },
            },
            {
              q: {
                id: "Apa perbedaan utama policing dan shaping?",
                en: "What is the main difference between policing and shaping?",
              },
              options: [
                {
                  id: "Policing hanya untuk suara, shaping hanya untuk video",
                  en: "Policing is for voice only, shaping for video only",
                },
                { id: "Shaping dipakai di inbound, policing di outbound", en: "Shaping is used inbound, policing outbound" },
                {
                  id: "Shaping membuang kelebihan, policing menahannya di buffer",
                  en: "Shaping drops the excess, policing buffers it",
                },
                {
                  id: "Policing membuang kelebihan, shaping menahannya di buffer",
                  en: "Policing drops the excess, shaping buffers it",
                },
              ],
              answer: 3,
              why: {
                id: "Policing membuang atau menandai ulang trafik di atas batas. Shaping menghaluskan trafik dengan menunda, dan umumnya hanya outbound.",
                en: "Policing drops or re-marks traffic above the limit. Shaping smooths traffic by delaying it, and generally works outbound only.",
              },
            },
            {
              q: {
                id: "Nilai DSCP mana yang umum dipakai untuk suara (Expedited Forwarding)?",
                en: "Which DSCP value is commonly used for voice (Expedited Forwarding)?",
              },
              options: [
                { id: "34", en: "34" },
                { id: "0", en: "0" },
                { id: "26", en: "26" },
                { id: "46", en: "46" },
              ],
              answer: 3,
              why: {
                id: "EF sama dengan DSCP 46. Nilai 34 adalah AF41 untuk video, 26 adalah AF31, dan 0 adalah best effort.",
                en: "EF equals DSCP 46. Value 34 is AF41 for video, 26 is AF31, and 0 is best effort.",
              },
            },
            {
              q: {
                id: "ACL berisi satu baris: deny tcp any any eq 23. ACL itu dipasang inbound. Apa akibatnya?",
                en: "An ACL contains one line: deny tcp any any eq 23. It is applied inbound. What is the effect?",
              },
              options: [
                { id: "Semua trafik diblokir", en: "All traffic is blocked" },
                { id: "Telnet dan SSH diblokir", en: "Telnet and SSH are blocked" },
                { id: "Tidak ada yang diblokir", en: "Nothing is blocked" },
                { id: "Hanya Telnet yang diblokir", en: "Only Telnet is blocked" },
              ],
              answer: 0,
              why: {
                id: "Implicit deny di akhir ACL membuang semua trafik lain. Dibutuhkan permit ip any any agar hanya Telnet yang diblokir.",
                en: "The implicit deny at the end drops everything else. A permit ip any any line is needed for only Telnet to be blocked.",
              },
            },
            {
              q: { id: "Di mana standard ACL sebaiknya ditempatkan?", en: "Where should a standard ACL generally be placed?" },
              options: [
                { id: "Hanya di port trunk", en: "Only on trunk ports" },
                { id: "Dekat dengan sumber", en: "Close to the source" },
                { id: "Di setiap router yang dilewati", en: "On every router in the path" },
                { id: "Dekat dengan tujuan", en: "Close to the destination" },
              ],
              answer: 3,
              why: {
                id: "Standard ACL hanya melihat sumber. Jika ditempatkan dekat sumber, ia akan memblokir akses sumber itu ke semua tujuan.",
                en: "A standard ACL looks only at the source. Placed near the source, it would block that source from every destination.",
              },
            },
            {
              q: {
                id: "Port security dalam mode default mendeteksi MAC tidak dikenal melebihi batas. Apa yang terjadi?",
                en: "Port security in its default mode sees an unknown MAC beyond the limit. What happens?",
              },
              options: [
                {
                  id: "Frame dibuang dan dicatat, port tetap aktif",
                  en: "The frame is dropped and logged, the port stays up",
                },
                { id: "Frame dibuang tanpa log", en: "The frame is dropped without a log" },
                { id: "Port masuk err-disabled", en: "The port goes err-disabled" },
                { id: "MAC lama diganti dengan MAC baru", en: "The old MAC is replaced with the new one" },
              ],
              answer: 2,
              why: {
                id: "Mode default adalah shutdown. Protect membuang tanpa log, sedangkan restrict membuang dan mencatat tanpa mematikan port.",
                en: "The default mode is shutdown. Protect drops silently, and restrict drops and logs without shutting the port.",
              },
            },
            {
              q: {
                id: "Fitur apa yang mencegah DHCP server liar di access port?",
                en: "Which feature stops a rogue DHCP server on an access port?",
              },
              options: [
                { id: "Storm control", en: "Storm control" },
                { id: "DHCP snooping", en: "DHCP snooping" },
                { id: "Port mirroring", en: "Port mirroring" },
                { id: "Root Guard", en: "Root Guard" },
              ],
              answer: 1,
              why: {
                id: "DHCP snooping membuang pesan server (Offer, Ack) yang masuk lewat untrusted port.",
                en: "DHCP snooping drops server messages (Offer, Ack) that arrive on untrusted ports.",
              },
            },
            {
              q: {
                id: "Dynamic ARP Inspection memvalidasi ARP memakai data dari mana?",
                en: "Which data does Dynamic ARP Inspection use to validate ARP?",
              },
              options: [
                { id: "Tabel CEF adjacency", en: "The CEF adjacency table" },
                { id: "Database VTP", en: "The VTP database" },
                { id: "Routing table global", en: "The global routing table" },
                { id: "Tabel DHCP snooping binding", en: "The DHCP snooping binding table" },
              ],
              answer: 3,
              why: {
                id: "DAI mencocokkan pasangan IP dan MAC dengan binding dari DHCP snooping, atau dengan ARP ACL untuk host statis.",
                en: "DAI matches IP and MAC pairs against DHCP snooping bindings, or against ARP ACLs for static hosts.",
              },
            },
            {
              q: {
                id: "Metode HTTP mana yang dipakai untuk membaca data lewat REST API tanpa mengubahnya?",
                en: "Which HTTP method reads data through a REST API without changing it?",
              },
              options: [
                { id: "GET", en: "GET" },
                { id: "DELETE", en: "DELETE" },
                { id: "PUT", en: "PUT" },
                { id: "POST", en: "POST" },
              ],
              answer: 0,
              why: {
                id: "GET adalah operasi baca pada CRUD. POST membuat, PUT mengganti, dan DELETE menghapus.",
                en: "GET is the read operation in CRUD. POST creates, PUT replaces, and DELETE removes.",
              },
            },
            {
              q: {
                id: "Pada JSON {\"vlans\": [10, 20, 30]}, apa tipe nilai dari \"vlans\"?",
                en: "In the JSON {\"vlans\": [10, 20, 30]}, what type is the value of \"vlans\"?",
              },
              options: [
                { id: "Object", en: "Object" },
                { id: "Array", en: "Array" },
                { id: "Boolean", en: "Boolean" },
                { id: "String", en: "String" },
              ],
              answer: 1,
              why: {
                id: "Tanda kurung siku menandakan array. Object memakai kurung kurawal dan string memakai tanda kutip ganda.",
                en: "Square brackets denote an array. Objects use curly braces and strings use double quotes.",
              },
            },
            {
              q: { id: "Karakteristik mana yang benar tentang Ansible?", en: "Which characteristic of Ansible is correct?" },
              options: [
                { id: "Memakai manifest berbahasa Ruby", en: "It uses manifests written in Ruby" },
                { id: "Agentless dan memakai playbook YAML", en: "It is agentless and uses YAML playbooks" },
                { id: "Membutuhkan agent di setiap router", en: "It needs an agent on every router" },
                { id: "Hanya bekerja melalui SNMP", en: "It works only through SNMP" },
              ],
              answer: 1,
              why: {
                id: "Ansible mendorong konfigurasi lewat SSH atau API tanpa agent. Model agent dengan pull adalah ciri tradisional Puppet dan Chef.",
                en: "Ansible pushes configuration over SSH or APIs without agents. The agent and pull model is traditionally Puppet and Chef.",
              },
            },
            {
              q: {
                id: "API apa yang dipakai controller untuk berkomunikasi dengan perangkat jaringan?",
                en: "Which API does a controller use to communicate with network devices?",
              },
              options: [
                { id: "Eastbound", en: "Eastbound" },
                { id: "Outbound", en: "Outbound" },
                { id: "Southbound", en: "Southbound" },
                { id: "Northbound", en: "Northbound" },
              ],
              answer: 2,
              why: {
                id: "Southbound mengarah ke perangkat (NETCONF, RESTCONF, OpenFlow). Northbound mengarah ke aplikasi dan script.",
                en: "Southbound faces the devices (NETCONF, RESTCONF, OpenFlow). Northbound faces applications and scripts.",
              },
            },
            {
              q: {
                id: "Perintah show ntp status menampilkan \"Clock is unsynchronized\". Apa yang diperiksa lebih dulu?",
                en: "show ntp status displays \"Clock is unsynchronized\". What should you check first?",
              },
              options: [
                { id: "Konektivitas TCP 443 ke NTP server", en: "TCP 443 reachability to the NTP server" },
                { id: "Versi SNMP yang dipakai", en: "The SNMP version in use" },
                { id: "Konektivitas UDP 123 ke NTP server", en: "UDP 123 reachability to the NTP server" },
                { id: "Jumlah MAC di port security", en: "The MAC count in port security" },
              ],
              answer: 2,
              why: {
                id: "NTP berjalan di UDP 123, jadi ACL atau routing yang memutus port itu mencegah sinkronisasi. Sinkronisasi awal juga butuh beberapa menit.",
                en: "NTP runs on UDP 123, so an ACL or routing issue on that port prevents sync. Initial synchronization also takes a few minutes.",
              },
            },
          ],
        },
        {
          id: "ccna-5",
          title: {
            id: "Static Routing: default, floating, dan recursive",
            en: "Static Routing: default, floating, and recursive",
          },
          summary: {
            id: "Menulis, memilih, dan memeriksa static route: next hop, exit interface, default, floating, summary ke Null0, serta tracking dengan IP SLA.",
            en: "Writing, choosing, and checking static routes: next hop, exit interface, default, floating, summary to Null0, and tracking with IP SLA.",
          },
          sections: [
            {
              title: { id: "Kapan memakai static route", en: "When to use a static route" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Static route** adalah rute yang ditulis sendiri oleh administrator. Router tidak bertukar informasi dengan router lain, sehingga tidak ada beban CPU dan bandwidth, tetapi rute juga tidak menyesuaikan diri saat topologi berubah.",
                    en: "A **static route** is written by the administrator. Routers exchange no information, so there is no CPU or bandwidth cost, but the route does not adapt when the topology changes.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Static route dan dynamic routing", en: "Static routes versus dynamic routing" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "Static", en: "Static" },
                    { id: "Dynamic (OSPF, IS-IS, EIGRP)", en: "Dynamic (OSPF, IS-IS, EIGRP)" },
                  ],
                  rows: [
                    [
                      { id: "Konfigurasi", en: "Configuration" },
                      { id: "Ditulis per tujuan di setiap router", en: "Written per destination on every router" },
                      { id: "Router saling belajar", en: "Routers learn from each other" },
                    ],
                    [
                      { id: "Saat link putus", en: "When a link fails" },
                      { id: "Hanya hilang jika next hop tidak terjangkau", en: "Removed only if the next hop is unreachable" },
                      { id: "Menghitung jalur baru", en: "Computes a new path" },
                    ],
                    [
                      { id: "Administrative distance", en: "Administrative distance" },
                      { id: "1", en: "1" },
                      { id: "110, 115, 90", en: "110, 115, 90" },
                    ],
                    [
                      { id: "Cocok untuk", en: "Good for" },
                      { id: "Cabang satu jalur, default ke ISP", en: "Single-path branches, default to an ISP" },
                      { id: "Jaringan dengan banyak jalur", en: "Networks with many paths" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Ingat arah balik. Ping hanya berhasil jika router **tujuan** juga punya rute kembali ke sumber. Ini penyebab paling sering static route \"tidak jalan\".",
                    en: "Remember the return path. A ping works only if the **destination** router also has a route back to the source. This is the most common reason a static route \"does not work\".",
                  },
                },
              ],
            },
            {
              title: { id: "Tiga cara menulis next hop", en: "Three ways to write the next hop" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Bentuk umumnya `ip route <network> <mask> <tujuan> [AD]`. Tujuannya bisa berupa IP next hop, interface keluar, atau keduanya.",
                    en: "The general form is `ip route <network> <mask> <target> [AD]`. The target can be a next-hop IP, an exit interface, or both.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Jenis static route menurut target", en: "Static route types by target" },
                  head: [
                    { id: "Jenis", en: "Type" },
                    { id: "Contoh", en: "Example" },
                    { id: "Catatan", en: "Notes" },
                  ],
                  rows: [
                    [
                      { id: "Recursive", en: "Recursive" },
                      { id: "`ip route 10.20.0.0 255.255.255.0 10.0.12.2`", en: "`ip route 10.20.0.0 255.255.255.0 10.0.12.2`" },
                      { id: "Router mencari lagi jalur ke 10.0.12.2", en: "The router looks up 10.0.12.2 again" },
                    ],
                    [
                      { id: "Directly attached", en: "Directly attached" },
                      {
                        id: "`ip route 10.20.0.0 255.255.255.0 Serial0/1/0`",
                        en: "`ip route 10.20.0.0 255.255.255.0 Serial0/1/0`",
                      },
                      { id: "Aman di link point-to-point saja", en: "Safe only on point-to-point links" },
                    ],
                    [
                      { id: "Fully specified", en: "Fully specified" },
                      {
                        id: "`ip route 10.20.0.0 255.255.255.0 Gi0/0/1 10.0.12.2`",
                        en: "`ip route 10.20.0.0 255.255.255.0 Gi0/0/1 10.0.12.2`",
                      },
                      { id: "Interface dan next hop dikunci", en: "Interface and next hop are both fixed" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Jangan memakai interface Ethernet saja sebagai target. Router akan menganggap semua tujuan ada di segmen itu dan mengirim **ARP untuk setiap host tujuan**. Rute hanya jalan jika tetangga memakai proxy ARP, dan tabel ARP bisa membengkak.",
                    en: "Do not use an Ethernet interface alone as the target. The router assumes every destination is on that segment and sends an **ARP for each destination host**. It works only if the neighbor runs proxy ARP, and the ARP table can grow very large.",
                  },
                },
              ],
            },
            {
              title: { id: "Default, summary, dan host route", en: "Default, summary, and host routes" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Default route** (0.0.0.0/0) dipakai jika tidak ada rute lain yang cocok. **Summary route** menggabungkan beberapa subnet menjadi satu baris. **Host route** (/32 atau /128) menunjuk satu alamat dan selalu menang karena prefix-nya paling panjang.",
                    en: "A **default route** (0.0.0.0/0) is used when nothing else matches. A **summary route** combines several subnets in one line. A **host route** (/32 or /128) points to one address and always wins because it has the longest prefix.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Default, summary, host, dan Null0", en: "Default, summary, host, and Null0" },
                  code: [
                    "R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                    "R1(config)# ip route 10.20.0.0 255.255.252.0 10.0.12.2",
                    "R1(config)# ip route 10.20.1.10 255.255.255.255 10.0.13.2",
                    "R1(config)# ip route 10.0.0.0 255.0.0.0 Null0",
                    "! IPv6",
                    "R1(config)# ipv6 unicast-routing",
                    "R1(config)# ipv6 route ::/0 2001:db8:ffff::1",
                    "R1(config)# ipv6 route 2001:db8:20::/48 2001:db8:12::2",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "**Null0** membuang paket. Rute ringkasan ke Null0 mencegah loop: jika ISP mengirim paket untuk 10.99.0.1 dan subnet itu tidak ada, R1 membuangnya, bukan mengembalikannya ke ISP lewat default route. Subnet yang benar-benar ada tetap menang karena lebih spesifik.",
                    en: "**Null0** discards packets. A summary route to Null0 prevents a loop: if the ISP sends a packet for 10.99.0.1 and that subnet does not exist, R1 drops it instead of returning it to the ISP through the default route. Subnets that do exist still win because they are more specific.",
                  },
                },
              ],
            },
            {
              title: { id: "Floating static dan tracking", en: "Floating static routes and tracking" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Floating static route** adalah cadangan dengan AD lebih tinggi. Untuk mendampingi static route lain, cukup AD 2 sampai 254. Untuk mendampingi OSPF (110) atau IS-IS (115), AD harus lebih besar dari angka itu. AD 255 berarti rute tidak pernah dipakai.",
                    en: "A **floating static route** is a backup with a higher AD. To back up another static route, any AD from 2 to 254 works. To back up OSPF (110) or IS-IS (115), the AD must exceed that number. AD 255 means the route is never used.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Masalahnya, router hanya mencabut static route jika interface keluar turun atau next hop tidak terjangkau. Jika ada switch di antara dua router, interface tetap **up** walaupun router lawan mati, dan trafik hilang. Solusinya **IP SLA** dengan **object tracking**.",
                    en: "The catch is that a router removes a static route only when the exit interface goes down or the next hop becomes unreachable. With a switch between two routers, the interface stays **up** even if the far router dies, and traffic is lost. The fix is **IP SLA** with **object tracking**.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Static route yang mengikuti hasil ping", en: "A static route that follows a ping result" },
                  code: [
                    "R1(config)# ip sla 1",
                    "R1(config-ip-sla)# icmp-echo 10.0.12.2 source-interface GigabitEthernet0/0/1",
                    "R1(config-ip-sla-echo)# frequency 5",
                    "R1(config)# ip sla schedule 1 life forever start-time now",
                    "R1(config)# track 1 ip sla 1 reachability",
                    "!",
                    "R1(config)# ip route 10.20.0.0 255.255.255.0 10.0.12.2 track 1",
                    "R1(config)# ip route 10.20.0.0 255.255.255.0 10.0.13.2 10",
                  ].join('\n'),
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "Dua static route dengan prefix dan AD yang sama sama-sama masuk ke tabel, dan router membagi trafik di antara keduanya.",
                      en: "Two static routes with the same prefix and AD both enter the table, and the router shares traffic between them.",
                    },
                    {
                      id: "Kata kunci `permanent` menahan rute di tabel walaupun interface turun. Jangan dipakai bersama rute cadangan.",
                      en: "The `permanent` keyword keeps the route in the table even when the interface goes down. Do not combine it with a backup route.",
                    },
                    {
                      id: "Untuk VRF, tulis `ip route vrf NAMA ...`. Tanpa `vrf`, rute masuk ke tabel global.",
                      en: "For a VRF, write `ip route vrf NAME ...`. Without `vrf`, the route goes into the global table.",
                    },
                  ],
                },
              ],
            },
            {
              title: { id: "Troubleshooting static route", en: "Troubleshooting static routes" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Gejala dan penyebab", en: "Symptoms and causes" },
                  head: [
                    { id: "Gejala", en: "Symptom" },
                    { id: "Penyebab yang sering", en: "Common cause" },
                  ],
                  rows: [
                    [
                      { id: "Rute ada di `show run`, tidak ada di tabel", en: "Route is in `show run` but not in the table" },
                      {
                        id: "Next hop tidak terjangkau, interface down, atau AD kalah",
                        en: "Next hop unreachable, interface down, or a losing AD",
                      },
                    ],
                    [
                      { id: "Rute ada, ping gagal", en: "Route is present, ping fails" },
                      { id: "Tidak ada rute balik di router tujuan", en: "No return route on the destination router" },
                    ],
                    [
                      { id: "Traceroute berulang di dua router", en: "Traceroute repeats between two routers" },
                      { id: "Dua default route saling menunjuk", en: "Two default routes point at each other" },
                    ],
                    [
                      { id: "Rute cadangan selalu aktif", en: "The backup route is always active" },
                      { id: "AD cadangan lebih rendah dari rute utama", en: "The backup AD is lower than the primary's" },
                    ],
                  ],
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show ip route static",
              note: {
                id: "Hanya static route. Kode S; tanda `*` berarti kandidat default.",
                en: "Static routes only. Code S; `*` marks the default candidate.",
              },
            },
            {
              cmd: "show ip route 10.20.0.50",
              note: {
                id: "Rute yang benar-benar dipakai untuk satu tujuan.",
                en: "The route actually used for one destination.",
              },
            },
            {
              cmd: "show ip static route",
              note: {
                id: "Semua static route yang dikonfigurasi, termasuk yang tidak masuk ke tabel.",
                en: "All configured static routes, including those not installed.",
              },
            },
            {
              cmd: "show ip cef 10.20.0.50 detail",
              note: {
                id: "Next hop dan interface akhir setelah pencarian recursive.",
                en: "Final next hop and interface after the recursive lookup.",
              },
            },
            {
              cmd: "show track 1",
              note: {
                id: "Status up atau down dan rute yang memakai track ini.",
                en: "Up or down state, and which routes use this track.",
              },
            },
            {
              cmd: "show ip sla statistics 1",
              note: { id: "Hasil ping terakhir dan jumlah kegagalan.", en: "Latest ping result and failure count." },
            },
            {
              cmd: "traceroute 10.20.0.1 source Loopback10",
              note: {
                id: "Jalur sebenarnya, dengan sumber LAN agar rute balik ikut diuji.",
                en: "The real path, sourced from the LAN so the return route is tested too.",
              },
            },
          ],
          takeaways: [
            {
              id: "Static route punya AD 1 dan harus ada di kedua arah.",
              en: "Static routes have AD 1 and must exist in both directions.",
            },
            {
              id: "Di Ethernet, tulis IP next hop, bukan interface saja.",
              en: "On Ethernet, write the next-hop IP, not just the interface.",
            },
            {
              id: "AD floating static harus lebih tinggi dari rute utamanya.",
              en: "A floating static's AD must be higher than the primary route's.",
            },
            {
              id: "Interface yang up tidak menjamin router lawan hidup. Pakai IP SLA dan track.",
              en: "An interface that is up does not prove the far router is alive. Use IP SLA and tracking.",
            },
            {
              id: "Summary ke Null0 mencegah loop dengan default route.",
              en: "A summary to Null0 prevents loops with a default route.",
            },
          ],
          lab: {
            title: { id: "Static route utama, cadangan, dan tracking", en: "Primary, backup, and tracked static routes" },
            goal: {
              id: "Kantor pusat (R1) dan cabang (R2) terhubung langsung. Jika jalur langsung gagal, trafik pindah lewat R3. IP SLA memeriksa jalur utama setiap 5 detik, dan rute 10.0.0.0/8 ke Null0 mencegah loop dengan ISP.",
              en: "Headquarters (R1) and the branch (R2) have a direct link. If it fails, traffic moves through R3. IP SLA probes the primary path every 5 seconds, and the 10.0.0.0/8 route to Null0 prevents a loop with the ISP.",
            },
            topology: {
              height: 360,
              nodes: [
                {
                  name: "ISP",
                  type: "cloud",
                  x: 90,
                  y: 90,
                  notes: ["203.0.113.1"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 330,
                  y: 90,
                  notes: ["LAN 10.10.0.0/24", "Track 1"],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 680,
                  y: 90,
                  notes: ["LAN 10.20.0.0/24", "Track 1"],
                },
                {
                  name: "R3",
                  type: "router",
                  x: 505,
                  y: 280,
                  notes: ["Backup path"],
                },
              ],
              links: [
                {
                  a: "ISP",
                  b: "R1",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "203.0.113.0/30",
                },
                {
                  a: "R1",
                  b: "R2",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                  net: "10.0.12.0/30",
                },
                {
                  a: "R1",
                  b: "R3",
                  aPort: "Gi0/0/2",
                  bPort: "Gi0/0/0",
                  net: "10.0.13.0/30",
                },
                {
                  a: "R2",
                  b: "R3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/1",
                  net: "10.0.23.0/30",
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "interface Loopback10",
                  " description HQ LAN",
                  " ip address 10.10.0.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To ISP",
                  " ip address 203.0.113.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description Primary link to R2",
                  " ip address 10.0.12.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description Backup link to R3",
                  " ip address 10.0.13.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "ip sla 1",
                  " icmp-echo 10.0.12.2 source-interface GigabitEthernet0/0/1",
                  " frequency 5",
                  "ip sla schedule 1 life forever start-time now",
                  "track 1 ip sla 1 reachability",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 203.0.113.1 name TO-ISP",
                  "ip route 10.0.0.0 255.0.0.0 Null0 name NO-LOOP",
                  "ip route 10.20.0.0 255.255.255.0 10.0.12.2 track 1 name BRANCH-PRIMARY",
                  "ip route 10.20.0.0 255.255.255.0 10.0.13.2 10 name BRANCH-BACKUP",
                ].join('\n'),
              },
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "interface Loopback10",
                  " description Branch LAN",
                  " ip address 10.20.0.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description Primary link to R1",
                  " ip address 10.0.12.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description Backup link to R3",
                  " ip address 10.0.23.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "ip sla 1",
                  " icmp-echo 10.0.12.1 source-interface GigabitEthernet0/0/0",
                  " frequency 5",
                  "ip sla schedule 1 life forever start-time now",
                  "track 1 ip sla 1 reachability",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 10.0.12.1 track 1 name PRIMARY",
                  "ip route 0.0.0.0 0.0.0.0 10.0.23.2 10 name BACKUP",
                ].join('\n'),
              },
              {
                device: "R3",
                code: [
                  "hostname R3",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 10.0.13.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R2",
                  " ip address 10.0.23.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 10.0.13.1",
                  "ip route 10.20.0.0 255.255.255.0 10.0.23.1",
                ].join('\n'),
              },
              {
                device: "ISP",
                code: [
                  "hostname ISP",
                  "!",
                  "interface Loopback100",
                  " description Internet test address",
                  " ip address 198.18.0.1 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 203.0.113.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "! Lab only: a real ISP does not route private addresses, use NAT",
                  "ip route 10.0.0.0 255.0.0.0 203.0.113.2",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show ip route static` di R1 menampilkan 10.20.0.0/24 lewat 10.0.12.2 dengan [1/0]. Rute lewat 10.0.13.2 belum terlihat.",
                en: "`show ip route static` on R1 shows 10.20.0.0/24 via 10.0.12.2 with [1/0]. The route via 10.0.13.2 is not visible yet.",
              },
              {
                id: "Dari R1, `ping 10.20.0.1 source Loopback10` berhasil. Dari R2, `ping 198.18.0.1 source Loopback10` berhasil.",
                en: "From R1, `ping 10.20.0.1 source Loopback10` works. From R2, `ping 198.18.0.1 source Loopback10` works.",
              },
              {
                id: "Hapus IP address di Gi0/0/0 milik R2. Interface R1 tetap up, tetapi `show track 1` menjadi Down dan rute pindah ke 10.0.13.2 dengan [10/0].",
                en: "Remove the IP address from Gi0/0/0 on R2. R1's interface stays up, but `show track 1` goes Down and the route moves to 10.0.13.2 with [10/0].",
              },
              {
                id: "Dari ISP, `traceroute 10.99.0.1` berhenti di R1. Hapus rute Null0, ulangi, dan lihat paket berputar antara R1 dan ISP.",
                en: "From ISP, `traceroute 10.99.0.1` stops at R1. Remove the Null0 route, repeat it, and watch packets bounce between R1 and ISP.",
              },
              {
                id: "Hapus rute 10.20.0.0/24 di R3 saat jalur cadangan aktif. Paket berputar antara R1 dan R3, karena default route R3 menunjuk ke R1.",
                en: "Remove the 10.20.0.0/24 route on R3 while the backup path is active. Packets loop between R1 and R3, because R3's default route points at R1.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Berapa administrative distance default sebuah static route dengan IP next hop?",
                en: "What is the default administrative distance of a static route with a next-hop IP?",
              },
              options: [
                { id: "1", en: "1" },
                { id: "110", en: "110" },
                { id: "0", en: "0" },
                { id: "5", en: "5" },
              ],
              answer: 0,
              why: {
                id: "AD 0 hanya untuk connected route. Karena AD-nya 1, static route mengalahkan semua routing protocol dengan prefix yang sama.",
                en: "AD 0 is only for connected routes. With AD 1, a static route beats every routing protocol for the same prefix.",
              },
            },
            {
              q: {
                id: "R1 punya rute ke LAN di belakang R2, tetapi ping dari LAN R1 gagal. `show ip route` di R1 benar. Apa yang diperiksa berikutnya?",
                en: "R1 has a route to the LAN behind R2, but pings from R1's LAN fail. `show ip route` on R1 is correct. What do you check next?",
              },
              options: [
                { id: "Hostname dan banner di router R2", en: "The hostname and banner on R2" },
                { id: "Prioritas spanning tree di switch LAN", en: "The spanning tree priority on the LAN switch" },
                { id: "Nomor process OSPF di router R1", en: "The OSPF process number on R1" },
                { id: "Rute balik ke LAN R1 di router R2", en: "The return route to R1's LAN on R2" },
              ],
              answer: 3,
              why: {
                id: "Setiap arah dirutekan sendiri. Paket bisa tiba di tujuan tetapi balasannya dibuang karena R2 tidak tahu jalan pulang.",
                en: "Each direction is routed separately. The packet may arrive, but the reply is dropped because R2 does not know the way back.",
              },
            },
            {
              q: {
                id: "Apa risiko `ip route 10.20.0.0 255.255.0.0 GigabitEthernet0/0/1` pada link Ethernet?",
                en: "What is the risk of `ip route 10.20.0.0 255.255.0.0 GigabitEthernet0/0/1` on an Ethernet link?",
              },
              options: [
                {
                  id: "Router mengirim ARP untuk setiap host tujuan",
                  en: "The router sends an ARP for every destination host",
                },
                { id: "Rute memakai AD 200 dan tidak pernah aktif", en: "The route uses AD 200 and never becomes active" },
                {
                  id: "Router menolak perintah karena tidak ada mask",
                  en: "The router rejects the command because it has no mask",
                },
                { id: "Interface berubah menjadi half duplex", en: "The interface changes to half duplex" },
              ],
              answer: 0,
              why: {
                id: "Tanpa next hop, tujuan dianggap terhubung langsung. Rute hanya berfungsi jika tetangga menjawab dengan proxy ARP.",
                en: "Without a next hop, destinations are treated as directly connected. It works only if the neighbor answers with proxy ARP.",
              },
            },
            {
              q: { id: "Mana yang disebut fully specified static route?", en: "Which one is a fully specified static route?" },
              options: [
                {
                  id: "`ip route 10.1.0.0 255.255.0.0 GigabitEthernet0/0/1 250`",
                  en: "`ip route 10.1.0.0 255.255.0.0 GigabitEthernet0/0/1 250`",
                },
                {
                  id: "`ip route 10.1.0.0 255.255.0.0 Null0 name BLACKHOLE`",
                  en: "`ip route 10.1.0.0 255.255.0.0 Null0 name BLACKHOLE`",
                },
                {
                  id: "`ip route 10.1.0.0 255.255.0.0 Gi0/0/1 10.0.12.2`",
                  en: "`ip route 10.1.0.0 255.255.0.0 Gi0/0/1 10.0.12.2`",
                },
                {
                  id: "`ip route 10.1.0.0 255.255.0.0 10.0.12.2 permanent`",
                  en: "`ip route 10.1.0.0 255.255.0.0 10.0.12.2 permanent`",
                },
              ],
              answer: 2,
              why: {
                id: "Fully specified menyebut interface keluar dan IP next hop sekaligus, sehingga rute tidak berpindah ke interface lain lewat pencarian recursive.",
                en: "Fully specified names both the exit interface and the next-hop IP, so the route cannot move to another interface through a recursive lookup.",
              },
            },
            {
              q: {
                id: "Rute utama adalah static route biasa. AD mana yang tepat untuk static route cadangan?",
                en: "The primary is a normal static route. Which AD suits the backup static route?",
              },
              options: [
                { id: "1", en: "1" },
                { id: "10", en: "10" },
                { id: "255", en: "255" },
                { id: "0", en: "0" },
              ],
              answer: 1,
              why: {
                id: "AD harus lebih besar dari 1. AD 1 membuat keduanya aktif bersamaan, dan AD 255 membuat rute tidak pernah dipakai.",
                en: "The AD must be above 1. AD 1 would make both active at once, and AD 255 means the route is never used.",
              },
            },
            {
              q: {
                id: "Dua static route ke 10.20.0.0/24 memakai next hop berbeda dan AD yang sama. Apa hasilnya?",
                en: "Two static routes to 10.20.0.0/24 use different next hops and the same AD. What happens?",
              },
              options: [
                { id: "Keduanya ditolak karena bentrok", en: "Both are rejected as a conflict" },
                { id: "Hanya rute yang ditulis pertama yang dipakai", en: "Only the route written first is used" },
                { id: "Keduanya dipakai untuk load balancing", en: "Both are used for load balancing" },
                { id: "Rute kedua menimpa rute pertama", en: "The second route overwrites the first" },
              ],
              answer: 2,
              why: {
                id: "Prefix, AD, dan metric yang sama berarti equal-cost. CEF membagi trafik, biasanya per pasangan sumber dan tujuan.",
                en: "The same prefix, AD, and metric means equal cost. CEF shares traffic, normally per source and destination pair.",
              },
            },
            {
              q: {
                id: "R1 dan R2 terhubung lewat switch. R2 mati listrik, tetapi static route di R1 tetap ada. Mengapa?",
                en: "R1 and R2 connect through a switch. R2 loses power, but the static route on R1 stays. Why?",
              },
              options: [
                { id: "Static route selalu bersifat permanen", en: "Static routes are always permanent" },
                { id: "Interface R1 ke switch masih up", en: "R1's interface to the switch is still up" },
                { id: "R1 masih menerima hello dari R2", en: "R1 still receives hellos from R2" },
                { id: "ARP di R1 tidak pernah kedaluwarsa", en: "ARP entries on R1 never expire" },
              ],
              answer: 1,
              why: {
                id: "Next hop tetap dianggap terjangkau karena subnet-nya masih connected. IP SLA dengan track bisa mendeteksi kegagalan ini.",
                en: "The next hop still looks reachable because its subnet is connected. IP SLA with tracking detects this failure.",
              },
            },
            {
              q: {
                id: "Pada `ip route 0.0.0.0 0.0.0.0 203.0.113.1 track 1`, apa yang terjadi saat track 1 down?",
                en: "With `ip route 0.0.0.0 0.0.0.0 203.0.113.1 track 1`, what happens when track 1 goes down?",
              },
              options: [
                { id: "AD rute berubah menjadi 255 di konfigurasi", en: "The route's AD becomes 255 in the configuration" },
                { id: "Interface keluar ikut dimatikan", en: "The exit interface is also shut down" },
                {
                  id: "Router mengirim trap lalu tetap memakai rute itu",
                  en: "The router sends a trap and keeps using the route",
                },
                { id: "Rute dicabut dari routing table", en: "The route is removed from the routing table" },
              ],
              answer: 3,
              why: {
                id: "Setelah dicabut, floating static dengan AD lebih tinggi masuk ke tabel. Rute utama kembali saat track up lagi.",
                en: "Once it is removed, the floating static with a higher AD enters the table. The primary returns when the track is up again.",
              },
            },
            {
              q: {
                id: "Apa fungsi `ip route 10.0.0.0 255.0.0.0 Null0` di router yang punya default route ke ISP?",
                en: "What does `ip route 10.0.0.0 255.0.0.0 Null0` do on a router with a default route to an ISP?",
              },
              options: [
                { id: "Mengubah alamat 10.x menjadi IP publik", en: "Translates 10.x addresses to public IPs" },
                {
                  id: "Mengirim paket 10.x ke ISP dengan prioritas rendah",
                  en: "Sends 10.x packets to the ISP at low priority",
                },
                {
                  id: "Membuang paket ke subnet 10.x yang tidak ada",
                  en: "Discards packets for 10.x subnets that do not exist",
                },
                {
                  id: "Memblokir semua trafik dari jaringan 10.0.0.0/8",
                  en: "Blocks all traffic from the 10.0.0.0/8 network",
                },
              ],
              answer: 2,
              why: {
                id: "Tanpa rute ini, paket untuk subnet yang tidak ada berputar antara router dan ISP. Subnet yang ada tetap menang karena lebih spesifik.",
                en: "Without it, packets for missing subnets bounce between the router and the ISP. Existing subnets still win because they are more specific.",
              },
            },
            {
              q: {
                id: "Tabel berisi 0.0.0.0/0 via 203.0.113.1, 10.20.0.0/16 via 10.0.12.2, dan 10.20.1.10/32 via 10.0.13.2. Ke mana paket untuk 10.20.1.10 dikirim?",
                en: "The table has 0.0.0.0/0 via 203.0.113.1, 10.20.0.0/16 via 10.0.12.2, and 10.20.1.10/32 via 10.0.13.2. Where does a packet for 10.20.1.10 go?",
              },
              options: [
                { id: "10.0.13.2", en: "10.0.13.2" },
                { id: "203.0.113.1", en: "203.0.113.1" },
                { id: "Dibagi antara 10.0.12.2 dan 10.0.13.2", en: "Shared between 10.0.12.2 and 10.0.13.2" },
                { id: "10.0.12.2", en: "10.0.12.2" },
              ],
              answer: 0,
              why: {
                id: "Prefix terpanjang selalu menang, dan /32 adalah yang terpanjang untuk IPv4.",
                en: "The longest prefix always wins, and /32 is the longest in IPv4.",
              },
            },
            {
              q: {
                id: "Apa arti `S*` di depan sebuah rute pada `show ip route`?",
                en: "What does `S*` in front of a route in `show ip route` mean?",
              },
              options: [
                { id: "Static route dengan load balancing", en: "A static route with load balancing" },
                { id: "Static route yang menjadi default", en: "A static route that is the default" },
                { id: "Static route yang dipelajari dari OSPF", en: "A static route learned from OSPF" },
                { id: "Static route yang sedang down", en: "A static route that is down" },
              ],
              answer: 1,
              why: {
                id: "S berarti static dan tanda bintang berarti kandidat default route. Baris \"Gateway of last resort\" menampilkan yang terpilih.",
                en: "S means static and the asterisk marks a candidate default. The \"Gateway of last resort\" line shows the chosen one.",
              },
            },
            {
              q: {
                id: "Static route ada di running-config, tetapi tidak ada di `show ip route`. Next hop-nya 10.0.99.2. Penyebab paling mungkin?",
                en: "A static route is in the running-config but not in `show ip route`. Its next hop is 10.0.99.2. What is the most likely cause?",
              },
              options: [
                { id: "Router tidak punya rute ke 10.0.99.2", en: "The router has no route to 10.0.99.2" },
                { id: "Router belum menyimpan konfigurasi ke NVRAM", en: "The configuration was not saved to NVRAM" },
                { id: "Router belum di-reload setelah perubahan", en: "The router was not reloaded after the change" },
                { id: "Static route butuh perintah `router static`", en: "Static routes need the `router static` command" },
              ],
              answer: 0,
              why: {
                id: "Static route recursive hanya dipasang jika next hop bisa ditemukan di routing table. Konfigurasi berlaku langsung tanpa reload.",
                en: "A recursive static route is installed only if the next hop resolves in the routing table. Changes apply at once without a reload.",
              },
            },
            {
              q: { id: "Perintah mana yang membuat default route IPv6?", en: "Which command creates an IPv6 default route?" },
              options: [
                { id: "`ipv6 default-gateway 2001:db8:12::2/64`", en: "`ipv6 default-gateway 2001:db8:12::2/64`" },
                { id: "`ipv6 route ::/0 2001:db8:12::2`", en: "`ipv6 route ::/0 2001:db8:12::2`" },
                { id: "`ip route ::/0 2001:db8:12::2`", en: "`ip route ::/0 2001:db8:12::2`" },
                { id: "`ipv6 route 0.0.0.0/0 2001:db8:12::2`", en: "`ipv6 route 0.0.0.0/0 2001:db8:12::2`" },
              ],
              answer: 1,
              why: {
                id: "Prefix ::/0 cocok dengan semua alamat IPv6. Perintah `ipv6 unicast-routing` juga dibutuhkan agar router meneruskan paket IPv6.",
                en: "The ::/0 prefix matches every IPv6 address. `ipv6 unicast-routing` is also required for the router to forward IPv6 packets.",
              },
            },
            {
              q: {
                id: "Empat LAN cabang, 10.20.0.0/24 sampai 10.20.3.0/24, ada di balik next hop yang sama. Static route tunggal mana yang paling tepat?",
                en: "Four branch LANs, 10.20.0.0/24 through 10.20.3.0/24, sit behind the same next hop. Which single static route fits best?",
              },
              options: [
                { id: "10.20.0.0 255.255.255.0", en: "10.20.0.0 255.255.255.0" },
                { id: "10.20.0.0 255.255.252.0", en: "10.20.0.0 255.255.252.0" },
                { id: "10.20.0.0 255.255.248.0", en: "10.20.0.0 255.255.248.0" },
                { id: "10.20.0.0 255.255.254.0", en: "10.20.0.0 255.255.254.0" },
              ],
              answer: 1,
              why: {
                id: "Empat jaringan /24 membentuk satu /22. Mask /23 hanya mencakup dua LAN, dan /21 mencakup delapan.",
                en: "Four /24 networks form one /22. A /23 covers only two LANs, and a /21 covers eight.",
              },
            },
            {
              q: {
                id: "Router A punya default route ke B, dan B punya default route ke A. Apa yang terjadi pada paket ke tujuan yang tidak dikenal keduanya?",
                en: "Router A has a default route to B, and B has a default route to A. What happens to a packet for a destination neither one knows?",
              },
              options: [
                { id: "Berputar sampai TTL habis", en: "It loops until the TTL expires" },
                { id: "Disimpan sampai rute ditemukan", en: "It is stored until a route is found" },
                { id: "Dikirim sebagai broadcast ke semua port", en: "It is broadcast out of all ports" },
                { id: "Dibuang langsung oleh router A", en: "Router A drops it at once" },
              ],
              answer: 0,
              why: {
                id: "Traceroute akan menampilkan A dan B bergantian. Perbaiki salah satu default route atau tambahkan summary ke Null0.",
                en: "Traceroute shows A and B alternating. Correct one of the default routes or add a summary to Null0.",
              },
            },
            {
              q: {
                id: "Situasi mana yang paling cocok untuk static route?",
                en: "Which situation suits static routing best?",
              },
              options: [
                { id: "Campus besar dengan banyak jalur redundan", en: "A large campus with many redundant paths" },
                { id: "Provider dengan ratusan router inti", en: "A provider with hundreds of core routers" },
                { id: "Data center yang sering menambah subnet", en: "A data center that adds subnets often" },
                { id: "Cabang kecil dengan satu link ke kantor pusat", en: "A small branch with one link to headquarters" },
              ],
              answer: 3,
              why: {
                id: "Dengan satu jalur keluar, tidak ada alternatif yang perlu dihitung. Cabang cukup memakai satu default route.",
                en: "With one exit, there is no alternative to compute. The branch needs only one default route.",
              },
            },
            {
              q: {
                id: "Apa bahaya kata kunci `permanent` pada static route utama yang punya cadangan?",
                en: "What is the danger of the `permanent` keyword on a primary static route that has a backup?",
              },
              options: [
                { id: "Rute dikirim ke semua tetangga OSPF", en: "The route is sent to all OSPF neighbors" },
                { id: "Rute mengabaikan longest prefix match", en: "The route ignores longest prefix match" },
                {
                  id: "Rute tetap di tabel saat interface down",
                  en: "The route stays in the table when the interface is down",
                },
                { id: "Rute tidak bisa dihapus tanpa reload router", en: "The route cannot be deleted without a reload" },
              ],
              answer: 2,
              why: {
                id: "Karena rute utama tidak pernah dicabut, floating static tidak mendapat kesempatan masuk ke tabel.",
                en: "Because the primary is never withdrawn, the floating static never gets a chance to enter the table.",
              },
            },
            {
              q: {
                id: "`ip route vrf CUST-A 0.0.0.0 0.0.0.0 192.0.2.1` dipasang. Siapa yang memakai rute ini?",
                en: "`ip route vrf CUST-A 0.0.0.0 0.0.0.0 192.0.2.1` is configured. Who uses this route?",
              },
              options: [
                { id: "Semua trafik yang tidak punya rute lain", en: "All traffic that has no other route" },
                { id: "Semua VRF kecuali CUST-A", en: "Every VRF except CUST-A" },
                { id: "Hanya trafik yang dibuat router sendiri", en: "Only traffic the router itself creates" },
                { id: "Hanya trafik di dalam VRF CUST-A", en: "Only traffic inside VRF CUST-A" },
              ],
              answer: 3,
              why: {
                id: "Setiap VRF punya routing table sendiri. Trafik di tabel global membutuhkan default route terpisah.",
                en: "Each VRF has its own routing table. Traffic in the global table needs a separate default route.",
              },
            },
            {
              q: {
                id: "Perintah mana yang menunjukkan next hop dan interface akhir yang dipakai CEF untuk 10.20.0.50?",
                en: "Which command shows the final next hop and interface CEF uses for 10.20.0.50?",
              },
              options: [
                { id: "`show running-config | include ip route`", en: "`show running-config | include ip route`" },
                { id: "`show ip protocols 10.20.0.50`", en: "`show ip protocols 10.20.0.50`" },
                { id: "`show ip interface brief`", en: "`show ip interface brief`" },
                { id: "`show ip cef 10.20.0.50`", en: "`show ip cef 10.20.0.50`" },
              ],
              answer: 3,
              why: {
                id: "CEF menyimpan hasil pencarian recursive, sehingga menampilkan jalur yang benar-benar dipakai untuk meneruskan paket.",
                en: "CEF stores the result of the recursive lookup, so it shows the path actually used to forward packets.",
              },
            },
            {
              q: {
                id: "IP SLA melakukan ping ke 10.0.12.2, tetapi track tetap down walaupun ping manual berhasil. Apa yang paling mungkin terlewat?",
                en: "IP SLA pings 10.0.12.2, but the track stays down although a manual ping works. What was most likely missed?",
              },
              options: [
                { id: "`ip routing` pada interface keluar", en: "`ip routing` on the exit interface" },
                { id: "`ip sla responder` di router lawan", en: "`ip sla responder` on the far router" },
                {
                  id: "`ip sla schedule 1 life forever start-time now`",
                  en: "`ip sla schedule 1 life forever start-time now`",
                },
                { id: "`standby 1 track 1` di interface LAN", en: "`standby 1 track 1` on the LAN interface" },
              ],
              answer: 2,
              why: {
                id: "Operasi IP SLA tidak berjalan sebelum dijadwalkan. ICMP echo tidak membutuhkan responder di sisi lawan.",
                en: "An IP SLA operation does not run until it is scheduled. ICMP echo needs no responder on the far side.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "ccnp",
      name: "CCNP",
      exam: "ENCOR 350-401 v1.2",
      title: { id: "CCNP Enterprise: ENCOR", en: "CCNP Enterprise: ENCOR" },
      summary: {
        id: "Arsitektur, virtualisasi, routing dan switching lanjut, assurance, keamanan, serta otomasi dan AI.",
        en: "Architecture, virtualization, advanced routing and switching, assurance, security, plus automation and AI.",
      },
      note: {
        id: "Bobot domain ENCOR v1.2: Architecture 15%, Virtualization 10%, Infrastructure 30%, Network Assurance 10%, Security 20%, Automation and AI 15%.",
        en: "ENCOR v1.2 domain weights: Architecture 15%, Virtualization 10%, Infrastructure 30%, Network Assurance 10%, Security 20%, Automation and AI 15%.",
      },
      chapters: [
        {
          id: "ccnp-1",
          title: { id: "Architecture: desain enterprise, HA, dan QoS", en: "Architecture: enterprise design, HA, and QoS" },
          summary: {
            id: "Memilih desain campus, menjaga layanan saat perangkat gagal, memahami SD-WAN dan SD-Access, serta membaca kebijakan QoS.",
            en: "Choosing a campus design, keeping service up when devices fail, understanding SD-WAN and SD-Access, and reading QoS policies.",
          },
          sections: [
            {
              title: { id: "Model desain campus", en: "Campus design models" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Desain hierarkis membagi campus menjadi **access** (koneksi endpoint, PoE, 802.1X), **distribution** (agregasi, batas Layer 2/Layer 3, kebijakan), dan **core** (transport cepat dengan kebijakan sesedikit mungkin). Tujuannya adalah membatasi failure domain dan membuat pertumbuhan bisa diprediksi.",
                    en: "Hierarchical design splits a campus into **access** (endpoint connections, PoE, 802.1X), **distribution** (aggregation, the Layer 2/Layer 3 boundary, policy), and **core** (fast transport with as little policy as possible). The goal is to contain failure domains and make growth predictable.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Perbandingan desain", en: "Design comparison" },
                  head: [
                    { id: "Desain", en: "Design" },
                    { id: "Cocok untuk", en: "Best for" },
                    { id: "Kelebihan", en: "Strength" },
                    { id: "Pertimbangan", en: "Trade-off" },
                  ],
                  rows: [
                    [
                      { id: "2-tier (collapsed core)", en: "2-tier (collapsed core)" },
                      { id: "Satu gedung atau campus kecil", en: "One building or a small campus" },
                      { id: "Perangkat lebih sedikit", en: "Fewer devices" },
                      {
                        id: "Sulit berkembang jika blok distribution bertambah",
                        en: "Hard to grow as distribution blocks are added",
                      },
                    ],
                    [
                      { id: "3-tier", en: "3-tier" },
                      { id: "Campus besar, banyak gedung", en: "Large, multi-building campus" },
                      { id: "Skala dan isolasi gangguan", en: "Scale and fault isolation" },
                      { id: "Biaya dan jumlah perangkat", en: "Cost and device count" },
                    ],
                    [
                      { id: "Routed access", en: "Routed access" },
                      { id: "Campus yang ingin menghindari STP", en: "Campuses avoiding STP" },
                      { id: "Konvergensi cepat, ECMP", en: "Fast convergence, ECMP" },
                      { id: "VLAN tidak bisa melintasi access switch", en: "VLANs cannot span access switches" },
                    ],
                    [
                      { id: "Fabric (SD-Access)", en: "Fabric (SD-Access)" },
                      { id: "Segmentasi dan mobilitas", en: "Segmentation and mobility" },
                      { id: "Kebijakan berbasis identitas", en: "Identity-based policy" },
                      { id: "Butuh Catalyst Center dan ISE", en: "Needs Catalyst Center and ISE" },
                    ],
                    [
                      { id: "Cloud", en: "Cloud" },
                      { id: "Aplikasi dan layanan elastis", en: "Elastic applications and services" },
                      { id: "Kapasitas sesuai kebutuhan", en: "Capacity on demand" },
                      { id: "Latency, biaya egress, tanggung jawab bersama", en: "Latency, egress cost, shared responsibility" },
                    ],
                  ],
                },
              ],
            },
            {
              title: { id: "High availability: redundansi, FHRP, dan SSO", en: "High availability: redundancy, FHRP, and SSO" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**SSO** (Stateful Switchover) menyinkronkan konfigurasi dan state Layer 2 ke supervisor standby. SSO sendiri tidak menyimpan adjacency routing protocol, karena itu dipasangkan dengan **NSF** (Nonstop Forwarding): data plane tetap meneruskan memakai CEF sementara tetangga yang mendukung **graceful restart** membantu membangun ulang tabel routing.",
                    en: "**SSO** (Stateful Switchover) synchronizes configuration and Layer 2 state to the standby supervisor. SSO alone does not preserve routing protocol adjacencies, so it is paired with **NSF** (Nonstop Forwarding): the data plane keeps forwarding from CEF while neighbors that support **graceful restart** help rebuild the routing table.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Mode redundansi supervisor", en: "Supervisor redundancy modes" },
                  head: [
                    { id: "Mode", en: "Mode" },
                    { id: "Kondisi standby", en: "Standby state" },
                    { id: "Waktu pulih", en: "Recovery" },
                  ],
                  rows: [
                    [
                      { id: "RPR", en: "RPR" },
                      { id: "Boot sebagian", en: "Partially booted" },
                      { id: "Menit", en: "Minutes" },
                    ],
                    [
                      { id: "RPR+", en: "RPR+" },
                      { id: "Boot penuh, tanpa state", en: "Fully booted, no state" },
                      { id: "Puluhan detik", en: "Tens of seconds" },
                    ],
                    [
                      { id: "SSO", en: "SSO" },
                      { id: "Hot standby, state sinkron", en: "Hot standby, state synced" },
                      { id: "Di bawah beberapa detik", en: "Within a few seconds" },
                    ],
                    [
                      { id: "SSO + NSF", en: "SSO + NSF" },
                      { id: "Hot standby, forwarding berlanjut", en: "Hot standby, forwarding continues" },
                      { id: "Hampir tanpa kehilangan paket", en: "Almost no packet loss" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**StackWise Virtual** menyatukan dua switch distribution menjadi satu perangkat logis. Access switch bisa memasang satu EtherChannel ke keduanya (**MEC**), sehingga tidak ada port yang diblokir STP dan HSRP tidak lagi diperlukan. **NSR** berbeda dari NSF: router menyimpan state routing di standby sendiri tanpa bantuan tetangga.",
                    en: "**StackWise Virtual** joins two distribution switches into one logical device. An access switch can run one EtherChannel to both (**MEC**), so STP blocks no port and HSRP is no longer needed. **NSR** differs from NSF: the router keeps routing state on its own standby with no help from neighbors.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "SSO dan NSF untuk OSPF", en: "SSO and NSF for OSPF" },
                  code: [
                    "SW1(config)# redundancy",
                    "SW1(config-red)# mode sso",
                    "SW1(config)# router ospf 1",
                    "SW1(config-router)# nsf ietf",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Konsep SD-WAN dan SD-Access", en: "SD-WAN and SD-Access concepts" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Kedua solusi memisahkan control plane, data plane, dan management plane. **SD-WAN** menghubungkan antar lokasi lewat transport apa pun (MPLS, internet, 5G) dengan tunnel IPsec. **SD-Access** membangun fabric di dalam campus dengan LISP, VXLAN, dan TrustSec.",
                    en: "Both solutions separate the control, data, and management planes. **SD-WAN** connects sites over any transport (MPLS, internet, 5G) using IPsec tunnels. **SD-Access** builds a fabric inside the campus with LISP, VXLAN, and TrustSec.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Komponen SD-WAN dan SD-Access", en: "SD-WAN and SD-Access components" },
                  head: [
                    { id: "Plane", en: "Plane" },
                    { id: "SD-WAN", en: "SD-WAN" },
                    { id: "SD-Access", en: "SD-Access" },
                  ],
                  rows: [
                    [
                      { id: "Management", en: "Management" },
                      { id: "SD-WAN Manager (vManage)", en: "SD-WAN Manager (vManage)" },
                      { id: "Catalyst Center", en: "Catalyst Center" },
                    ],
                    [
                      { id: "Control", en: "Control" },
                      { id: "Controller (vSmart), OMP", en: "Controller (vSmart), OMP" },
                      { id: "LISP map server / map resolver", en: "LISP map server / map resolver" },
                    ],
                    [
                      { id: "Orchestration", en: "Orchestration" },
                      { id: "Validator (vBond)", en: "Validator (vBond)" },
                      { id: "Catalyst Center dan ISE", en: "Catalyst Center and ISE" },
                    ],
                    [
                      { id: "Data", en: "Data" },
                      { id: "WAN Edge, IPsec", en: "WAN Edge, IPsec" },
                      { id: "VXLAN dengan SGT", en: "VXLAN with SGT" },
                    ],
                  ],
                },
              ],
            },
            {
              title: { id: "Membaca konfigurasi QoS", en: "Reading QoS configuration" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Cisco memakai **MQC** (Modular QoS CLI) dalam tiga langkah: `class-map` mengklasifikasi, `policy-map` menentukan perlakuan, `service-policy` memasangnya. **LLQ** (`priority`) memberi antrean prioritas yang dibatasi agar suara tidak menghabiskan link. **CBWFQ** (`bandwidth`) menjamin minimum saat terjadi kepadatan. **WRED** membuang paket acak lebih awal untuk mencegah TCP global synchronization.",
                    en: "Cisco uses **MQC** (Modular QoS CLI) in three steps: `class-map` classifies, `policy-map` sets the treatment, and `service-policy` applies it. **LLQ** (`priority`) gives a policed priority queue so that voice cannot consume the link. **CBWFQ** (`bandwidth`) guarantees a minimum during congestion. **WRED** drops random packets early to prevent TCP global synchronization.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Kebijakan QoS WAN", en: "A WAN QoS policy" },
                  code: [
                    "R1(config)# class-map match-any VOICE",
                    "R1(config-cmap)# match dscp ef",
                    "R1(config)# class-map match-any VIDEO",
                    "R1(config-cmap)# match dscp af41",
                    "R1(config)# policy-map WAN-OUT",
                    "R1(config-pmap)# class VOICE",
                    "R1(config-pmap-c)# priority percent 20",
                    "R1(config-pmap)# class VIDEO",
                    "R1(config-pmap-c)# bandwidth percent 30",
                    "R1(config-pmap)# class class-default",
                    "R1(config-pmap-c)# fair-queue",
                    "R1(config-pmap-c)# random-detect dscp-based",
                    "R1(config)# interface GigabitEthernet0/0/0",
                    "R1(config-if)# service-policy output WAN-OUT",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show redundancy states",
              note: {
                id: "\"peer state = STANDBY HOT\" menandakan SSO siap.",
                en: "\"peer state = STANDBY HOT\" means SSO is ready.",
              },
            },
            {
              cmd: "show stackwise-virtual",
              note: {
                id: "Domain, nomor switch, dan port StackWise Virtual link.",
                en: "Domain, switch numbers, and StackWise Virtual link ports.",
              },
            },
            {
              cmd: "show policy-map interface Gi0/0/0",
              note: { id: "Paket yang cocok, drop, dan antrean per kelas.", en: "Matched packets, drops, and queue per class." },
            },
            {
              cmd: "show ip ospf",
              note: {
                id: "Baris Non-Stop Forwarding menunjukkan NSF aktif.",
                en: "The Non-Stop Forwarding line shows whether NSF is enabled.",
              },
            },
          ],
          takeaways: [
            {
              id: "Core harus sederhana dan cepat; taruh kebijakan di distribution atau access.",
              en: "Keep the core simple and fast; put policy in distribution or access.",
            },
            {
              id: "SSO menjaga state Layer 2, NSF menjaga forwarding Layer 3 dengan bantuan tetangga, NSR tanpa bantuan tetangga.",
              en: "SSO keeps Layer 2 state, NSF keeps Layer 3 forwarding with neighbor help, and NSR does so without neighbor help.",
            },
            {
              id: "MEC ke StackWise Virtual menghilangkan port yang diblokir STP.",
              en: "MEC to a StackWise Virtual pair removes STP-blocked ports.",
            },
            {
              id: "LLQ dibatasi saat padat; CBWFQ menjamin minimum, bukan maksimum.",
              en: "LLQ is policed during congestion; CBWFQ guarantees a minimum, not a maximum.",
            },
            {
              id: "Di SD-WAN control plane adalah vSmart dengan OMP; di SD-Access adalah LISP.",
              en: "In SD-WAN the control plane is vSmart with OMP; in SD-Access it is LISP.",
            },
          ],
          lab: {
            title: { id: "StackWise Virtual dengan MEC dan QoS WAN", en: "StackWise Virtual with MEC and WAN QoS" },
            goal: {
              id: "DSW-1 dan DSW-2 menjadi satu switch logis bernama DSW. ASW1 terhubung ke keduanya lewat satu EtherChannel, sehingga tidak ada uplink yang diblokir STP. R1 memprioritaskan suara di link WAN.",
              en: "DSW-1 and DSW-2 become one logical switch named DSW. ASW1 connects to both with a single EtherChannel, so STP blocks no uplink. R1 prioritizes voice on the WAN link.",
            },
            topology: {
              height: 400,
              nodes: [
                {
                  name: "WAN",
                  type: "cloud",
                  x: 690,
                  y: 65,
                  notes: ["203.0.113.1"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 400,
                  y: 65,
                  notes: [],
                },
                {
                  name: "DSW-1",
                  type: "switch",
                  x: 215,
                  y: 205,
                  notes: ["Chassis 1"],
                },
                {
                  name: "DSW-2",
                  type: "switch",
                  x: 585,
                  y: 205,
                  notes: ["Chassis 2"],
                },
                {
                  name: "ASW1",
                  type: "switch",
                  x: 400,
                  y: 345,
                  notes: ["Po10 (LACP)"],
                },
              ],
              links: [
                {
                  a: "R1",
                  b: "WAN",
                  aPort: "Gi0/0/0",
                  net: "203.0.113.0/30",
                },
                {
                  a: "R1",
                  b: "DSW-1",
                  aPort: "Gi0/0/1",
                  bPort: "Twe1/0/48",
                  net: "10.0.1.0/30",
                },
                {
                  a: "R1",
                  b: "DSW-2",
                  aPort: "Gi0/0/2",
                  bPort: "Twe2/0/48",
                  net: "10.0.2.0/30",
                },
                {
                  a: "DSW-1",
                  b: "DSW-2",
                  aPort: "Hu1/0/49",
                  bPort: "Hu2/0/49",
                  net: "StackWise Virtual Link",
                },
                {
                  a: "ASW1",
                  b: "DSW-1",
                  aPort: "Te1/1/1",
                  bPort: "Twe1/0/1",
                },
                {
                  a: "ASW1",
                  b: "DSW-2",
                  aPort: "Te1/1/2",
                  bPort: "Twe2/0/1",
                },
              ],
              zones: [
                {
                  x: 110,
                  y: 150,
                  w: 580,
                  h: 110,
                  label: { id: "DSW", en: "DSW" },
                },
              ],
            },
            configs: [
              {
                device: "DSW-1",
                title: { id: "DSW-1, lalu konfigurasi bersama DSW", en: "DSW-1, then the shared DSW configuration" },
                code: [
                  "! Initial setup of chassis 1, before the reload",
                  "hostname DSW",
                  "!",
                  "stackwise-virtual",
                  " domain 10",
                  "!",
                  "interface HundredGigE1/0/49",
                  " stackwise-virtual link 1",
                  "interface TwentyFiveGigE1/0/47",
                  " stackwise-virtual dual-active-detection",
                  "!",
                  "! After write memory and reload, both chassis share this configuration",
                  "redundancy",
                  " mode sso",
                  "!",
                  "vlan 10",
                  " name STAFF",
                  "!",
                  "interface Port-channel10",
                  " description MEC to ASW1",
                  " switchport mode trunk",
                  " switchport trunk allowed vlan 10",
                  "!",
                  "interface TwentyFiveGigE1/0/1",
                  " switchport mode trunk",
                  " switchport trunk allowed vlan 10",
                  " channel-group 10 mode active",
                  "interface TwentyFiveGigE2/0/1",
                  " switchport mode trunk",
                  " switchport trunk allowed vlan 10",
                  " channel-group 10 mode active",
                  "!",
                  "interface Vlan10",
                  " ip address 10.10.10.1 255.255.255.0",
                  "!",
                  "interface TwentyFiveGigE1/0/48",
                  " no switchport",
                  " ip address 10.0.1.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  "interface TwentyFiveGigE2/0/48",
                  " no switchport",
                  " ip address 10.0.2.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.1",
                  " nsf ietf",
                  " passive-interface Vlan10",
                  " network 10.0.0.0 0.255.255.255 area 0",
                ].join('\n'),
              },
              {
                device: "DSW-2",
                title: { id: "Persiapan DSW-2", en: "DSW-2 preparation" },
                code: [
                  "! Initial setup of chassis 2, before the reload",
                  "! \"switch 1 renumber 2\" is entered in privileged EXEC mode",
                  "switch 1 renumber 2",
                  "!",
                  "stackwise-virtual",
                  " domain 10",
                  "!",
                  "interface HundredGigE1/0/49",
                  " stackwise-virtual link 1",
                  "interface TwentyFiveGigE1/0/47",
                  " stackwise-virtual dual-active-detection",
                  "!",
                  "! After write memory and reload, the ports become Hu2/0/49 and Twe2/0/47",
                  "! All later configuration is done once, on the active chassis",
                ].join('\n'),
              },
              {
                device: "ASW1",
                code: [
                  "hostname ASW1",
                  "!",
                  "vlan 10",
                  " name STAFF",
                  "!",
                  "interface Port-channel10",
                  " description MEC to DSW",
                  " switchport mode trunk",
                  " switchport trunk allowed vlan 10",
                  "!",
                  "interface range TenGigabitEthernet1/1/1 - 2",
                  " switchport mode trunk",
                  " switchport trunk allowed vlan 10",
                  " channel-group 10 mode active",
                  "!",
                  "interface range GigabitEthernet1/0/1 - 24",
                  " switchport mode access",
                  " switchport access vlan 10",
                  " spanning-tree portfast",
                  " spanning-tree bpduguard enable",
                ].join('\n'),
              },
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "class-map match-any VOICE",
                  " match dscp ef",
                  "class-map match-any VIDEO",
                  " match dscp af41",
                  "!",
                  "policy-map WAN-OUT",
                  " class VOICE",
                  "  priority percent 20",
                  " class VIDEO",
                  "  bandwidth percent 30",
                  " class class-default",
                  "  fair-queue",
                  "  random-detect dscp-based",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description WAN",
                  " ip address 203.0.113.2 255.255.255.252",
                  " service-policy output WAN-OUT",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To DSW chassis 1",
                  " ip address 10.0.1.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description To DSW chassis 2",
                  " ip address 10.0.2.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.9",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  " default-information originate",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show stackwise-virtual` di DSW menampilkan dua switch dalam domain 10.",
                en: "`show stackwise-virtual` on DSW shows two switches in domain 10.",
              },
              {
                id: "`show spanning-tree vlan 10` di ASW1 hanya menampilkan Po10 sebagai uplink, tanpa port yang diblokir.",
                en: "`show spanning-tree vlan 10` on ASW1 shows only Po10 as the uplink, with no blocked port.",
              },
              {
                id: "Jalankan `redundancy force-switchover` di DSW sambil melakukan ping lewat R1, lalu hitung paket yang hilang.",
                en: "Run `redundancy force-switchover` on DSW while pinging through R1, then count the lost packets.",
              },
              {
                id: "`show policy-map interface Gi0/0/0` di R1 menampilkan paket di kelas VOICE saat ada panggilan.",
                en: "`show policy-map interface Gi0/0/0` on R1 shows packets in class VOICE during a call.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Perusahaan dengan satu gedung dan 300 pengguna ingin biaya rendah. Desain mana yang paling tepat?",
                en: "A company with one building and 300 users wants low cost. Which design fits best?",
              },
              options: [
                { id: "Spine-leaf dengan 4 spine", en: "Spine-leaf with 4 spines" },
                { id: "Collapsed core 2-tier", en: "Two-tier collapsed core" },
                { id: "Three-tier dengan core khusus", en: "Three-tier with a dedicated core" },
                { id: "Full mesh antar access switch", en: "Full mesh between access switches" },
              ],
              answer: 1,
              why: {
                id: "Dengan satu blok distribution, layer core terpisah hanya menambah biaya. Collapsed core menggabungkan fungsi core dan distribution.",
                en: "With a single distribution block, a separate core only adds cost. A collapsed core combines the core and distribution functions.",
              },
            },
            {
              q: {
                id: "Fungsi mana yang TIDAK seharusnya diletakkan di layer core?",
                en: "Which function should NOT be placed in the core layer?",
              },
              options: [
                { id: "Routing Layer 3 dengan ECMP", en: "Layer 3 routing with ECMP" },
                { id: "Forwarding berkecepatan tinggi", en: "High-speed forwarding" },
                { id: "Pemfilteran ACL yang rumit", en: "Complex ACL filtering" },
                { id: "Jalur redundan antar blok", en: "Redundant paths between blocks" },
              ],
              answer: 2,
              why: {
                id: "Core harus meneruskan paket secepat mungkin. Kebijakan yang rumit menambah latency dan risiko, jadi letakkan di distribution atau access.",
                en: "The core should forward as fast as possible. Complex policy adds latency and risk, so it belongs in distribution or access.",
              },
            },
            {
              q: {
                id: "Apa keunggulan utama desain routed access?",
                en: "What is the main advantage of a routed access design?",
              },
              options: [
                { id: "VLAN dapat dibentangkan ke semua gedung", en: "VLANs can span every building" },
                { id: "Tidak bergantung pada STP di uplink", en: "Uplinks do not depend on STP" },
                { id: "Tidak membutuhkan alamat IP tambahan", en: "It needs no extra IP addressing" },
                { id: "Menghapus kebutuhan routing protocol", en: "It removes the need for a routing protocol" },
              ],
              answer: 1,
              why: {
                id: "Uplink Layer 3 memakai ECMP sehingga semua link aktif dan konvergensi ditangani routing protocol. Konsekuensinya, VLAN berhenti di access switch.",
                en: "Layer 3 uplinks use ECMP, so all links are active and the routing protocol handles convergence. The cost is that VLANs stop at the access switch.",
              },
            },
            {
              q: {
                id: "Apa yang disinkronkan SSO ke supervisor standby?",
                en: "What does SSO synchronize to the standby supervisor?",
              },
              options: [
                { id: "Konfigurasi dan state protokol Layer 2", en: "Configuration and Layer 2 protocol state" },
                { id: "Hanya running-config", en: "Only the running-config" },
                { id: "Hanya image IOS XE", en: "Only the IOS XE image" },
                { id: "Adjacency BGP dengan semua tetangga", en: "BGP adjacencies with every neighbor" },
              ],
              answer: 0,
              why: {
                id: "SSO menyinkronkan konfigurasi, state link, dan state Layer 2. Untuk Layer 3 dibutuhkan NSF atau NSR.",
                en: "SSO synchronizes configuration, link state, and Layer 2 state. Layer 3 needs NSF or NSR.",
              },
            },
            {
              q: { id: "Apa perbedaan NSF dan NSR?", en: "How do NSF and NSR differ?" },
              options: [
                { id: "Keduanya nama lain dari RPR+", en: "Both are other names for RPR+" },
                { id: "NSR butuh bantuan tetangga, NSF tidak", en: "NSR needs neighbor help, NSF does not" },
                { id: "NSF butuh bantuan tetangga, NSR tidak", en: "NSF needs neighbor help, NSR does not" },
                { id: "NSF untuk Layer 2, NSR untuk Layer 3", en: "NSF is for Layer 2, NSR for Layer 3" },
              ],
              answer: 2,
              why: {
                id: "NSF mengandalkan graceful restart, jadi tetangga harus NSF-aware. NSR menyimpan state routing di standby sehingga tetangga tidak menyadari switchover.",
                en: "NSF relies on graceful restart, so neighbors must be NSF-aware. NSR keeps routing state on the standby, so neighbors never notice the switchover.",
              },
            },
            {
              q: {
                id: "Dua switch distribution dijadikan StackWise Virtual. Mengapa HSRP tidak lagi dibutuhkan?",
                en: "Two distribution switches become a StackWise Virtual pair. Why is HSRP no longer needed?",
              },
              options: [
                { id: "Keduanya menjadi satu gateway logis", en: "They act as one logical gateway" },
                { id: "Setiap host memakai dua gateway", en: "Every host uses two gateways" },
                { id: "Access switch mengambil alih gateway", en: "The access switches take over as gateway" },
                { id: "STP menyediakan virtual IP", en: "STP provides a virtual IP" },
              ],
              answer: 0,
              why: {
                id: "Pasangan ini memiliki satu control plane dan satu alamat SVI, jadi gateway tetap ada saat salah satu chassis gagal.",
                en: "The pair has one control plane and one SVI address, so the gateway survives the loss of one chassis.",
              },
            },
            {
              q: {
                id: "Komponen SD-WAN mana yang membagikan rute dan kebijakan ke WAN Edge?",
                en: "Which SD-WAN component distributes routes and policies to WAN Edge devices?",
              },
              options: [
                { id: "vSmart (Controller)", en: "vSmart (Controller)" },
                { id: "vBond (Validator)", en: "vBond (Validator)" },
                { id: "vManage (Manager)", en: "vManage (Manager)" },
                { id: "Catalyst Center", en: "Catalyst Center" },
              ],
              answer: 0,
              why: {
                id: "vSmart menjalankan OMP sebagai control plane. vBond mengautentikasi dan memperkenalkan perangkat, sedangkan vManage adalah management plane.",
                en: "vSmart runs OMP as the control plane. vBond authenticates and introduces devices, and vManage is the management plane.",
              },
            },
            {
              q: {
                id: "Enkapsulasi data plane apa yang dipakai fabric SD-Access?",
                en: "Which data plane encapsulation does an SD-Access fabric use?",
              },
              options: [
                { id: "802.1Q", en: "802.1Q" },
                { id: "MPLS", en: "MPLS" },
                { id: "CAPWAP", en: "CAPWAP" },
                { id: "VXLAN", en: "VXLAN" },
              ],
              answer: 3,
              why: {
                id: "SD-Access memakai VXLAN dengan Group Policy Option yang membawa VNI dan SGT. LISP bertugas di control plane.",
                en: "SD-Access uses VXLAN with the Group Policy Option, which carries the VNI and SGT. LISP handles the control plane.",
              },
            },
            {
              q: {
                id: "Pada policy-map, perintah priority percent 20 memberi perlakuan apa?",
                en: "In a policy-map, what does priority percent 20 do?",
              },
              options: [
                { id: "Jaminan minimum 20% tanpa batas atas", en: "A 20% minimum guarantee with no upper limit" },
                { id: "Shaping semua trafik ke 20%", en: "Shaping of all traffic to 20%" },
                { id: "Pembuangan 20% paket secara acak", en: "Random drop of 20% of packets" },
                {
                  id: "Low-latency queue yang dibatasi 20% saat padat",
                  en: "A low-latency queue policed to 20% during congestion",
                },
              ],
              answer: 3,
              why: {
                id: "Priority membuat LLQ. Agar tidak membuat antrean lain kelaparan, kelas ini dibatasi saat terjadi kepadatan.",
                en: "The priority command creates an LLQ. To avoid starving other queues, the class is policed when the link is congested.",
              },
            },
            {
              q: {
                id: "Mekanisme apa yang membuang paket sebelum antrean penuh untuk menghindari TCP global synchronization?",
                en: "Which mechanism drops packets before a queue fills to avoid TCP global synchronization?",
              },
              options: [
                { id: "WRED", en: "WRED" },
                { id: "LLQ", en: "LLQ" },
                { id: "CBWFQ", en: "CBWFQ" },
                { id: "Tail drop", en: "Tail drop" },
              ],
              answer: 0,
              why: {
                id: "WRED membuang secara acak dan bertahap menurut nilai DSCP, sehingga sesi TCP tidak melambat bersamaan. Tail drop justru menyebabkan sinkronisasi itu.",
                en: "WRED drops randomly and progressively by DSCP value, so TCP sessions do not all back off together. Tail drop is what causes the synchronization.",
              },
            },
            {
              q: {
                id: "Di mana sebaiknya trust boundary QoS ditempatkan?",
                en: "Where should the QoS trust boundary be placed?",
              },
              options: [
                { id: "Di router WAN edge saja", en: "Only at the WAN edge router" },
                { id: "Di layer core", en: "In the core layer" },
                { id: "Sedekat mungkin dengan endpoint", en: "As close to the endpoint as possible" },
                { id: "Di sisi service provider", en: "On the service provider side" },
              ],
              answer: 2,
              why: {
                id: "Marking yang dilakukan sejak access membuat seluruh jalur bisa memakainya tanpa klasifikasi ulang. IP phone atau access switch biasanya menjadi batasnya.",
                en: "Marking at the access lets the whole path use it without reclassifying. An IP phone or access switch is usually the boundary.",
              },
            },
            {
              q: {
                id: "Kelas CBWFQ diberi bandwidth percent 30. Apa yang terjadi saat link tidak padat?",
                en: "A CBWFQ class has bandwidth percent 30. What happens when the link is not congested?",
              },
              options: [
                { id: "Kelas itu dibatasi tepat 30%", en: "The class is capped at exactly 30%" },
                { id: "Kelas itu tidak dilayani", en: "The class is not serviced" },
                { id: "Kelas itu boleh memakai lebih dari 30%", en: "The class may use more than 30%" },
                { id: "Semua paketnya ditandai ulang", en: "All its packets are re-marked" },
              ],
              answer: 2,
              why: {
                id: "Bandwidth adalah jaminan minimum yang berlaku saat padat. Pembatasan maksimum membutuhkan police atau shape.",
                en: "Bandwidth is a minimum guarantee that matters during congestion. Capping requires police or shape.",
              },
            },
            {
              q: {
                id: "Model layanan cloud mana yang memberi pelanggan kendali atas sistem operasi VM?",
                en: "Which cloud service model gives the customer control of the VM operating system?",
              },
              options: [
                { id: "SaaS", en: "SaaS" },
                { id: "IaaS", en: "IaaS" },
                { id: "PaaS", en: "PaaS" },
                { id: "FaaS", en: "FaaS" },
              ],
              answer: 1,
              why: {
                id: "Pada IaaS pelanggan mengelola OS, aplikasi, dan data. Pada PaaS dan SaaS, OS dikelola oleh penyedia.",
                en: "In IaaS the customer manages the OS, applications, and data. In PaaS and SaaS the provider manages the OS.",
              },
            },
            {
              q: {
                id: "Fitur apa yang mendeteksi kegagalan jalur dalam hitungan di bawah satu detik untuk OSPF, EIGRP, dan BGP sekaligus?",
                en: "Which feature provides sub-second path failure detection for OSPF, EIGRP, and BGP at once?",
              },
              options: [
                { id: "CDP", en: "CDP" },
                { id: "UDLD", en: "UDLD" },
                { id: "IP SLA", en: "IP SLA" },
                { id: "BFD", en: "BFD" },
              ],
              answer: 3,
              why: {
                id: "BFD adalah protokol hello ringan yang bisa dipakai banyak routing protocol, sehingga timer masing-masing tidak perlu diperkecil.",
                en: "BFD is a lightweight hello protocol shared by many routing protocols, so their own timers need not be reduced.",
              },
            },
            {
              q: { id: "Apa peran vBond dalam SD-WAN?", en: "What role does vBond play in SD-WAN?" },
              options: [
                {
                  id: "Mengautentikasi WAN Edge dan membantu NAT traversal",
                  en: "Authenticates WAN Edges and helps with NAT traversal",
                },
                { id: "Menyimpan template konfigurasi perangkat", en: "Stores device configuration templates" },
                { id: "Mengenkripsi trafik pengguna antar lokasi", en: "Encrypts user traffic between sites" },
                { id: "Menghitung best path OMP", en: "Computes the OMP best path" },
              ],
              answer: 0,
              why: {
                id: "vBond adalah titik kontak pertama: memvalidasi perangkat, memberi tahu alamat vSmart dan vManage, dan mendeteksi NAT melalui fungsi mirip STUN.",
                en: "vBond is the first point of contact: it validates devices, points them to vSmart and vManage, and detects NAT with STUN-like functions.",
              },
            },
            {
              q: {
                id: "Protokol control plane mana yang memetakan endpoint ke lokasi di SD-Access?",
                en: "Which control plane protocol maps endpoints to locations in SD-Access?",
              },
              options: [
                { id: "MP-BGP EVPN", en: "MP-BGP EVPN" },
                { id: "IS-IS", en: "IS-IS" },
                { id: "OMP", en: "OMP" },
                { id: "LISP", en: "LISP" },
              ],
              answer: 3,
              why: {
                id: "LISP memetakan EID (endpoint) ke RLOC (edge node). IS-IS sering dipakai untuk underlay, dan OMP adalah milik SD-WAN.",
                en: "LISP maps EIDs (endpoints) to RLOCs (edge nodes). IS-IS is common in the underlay, and OMP belongs to SD-WAN.",
              },
            },
            {
              q: {
                id: "Perintah service-policy output WAN-OUT terpasang tetapi kelas VOICE selalu 0 paket. Apa penyebab yang paling mungkin?",
                en: "service-policy output WAN-OUT is applied but class VOICE always shows 0 packets. What is the most likely cause?",
              },
              options: [
                { id: "CEF aktif pada router", en: "CEF is enabled on the router" },
                { id: "Paket suara tidak ditandai DSCP EF", en: "Voice packets are not marked DSCP EF" },
                { id: "Kelas class-default tidak ada", en: "class-default does not exist" },
                { id: "Interface memakai full-duplex", en: "The interface runs full duplex" },
              ],
              answer: 1,
              why: {
                id: "Class-map mencari dscp ef. Jika marking hilang atau di-reset di access, suara jatuh ke class-default.",
                en: "The class-map matches dscp ef. If the marking is missing or reset at the access, voice falls into class-default.",
              },
            },
            {
              q: {
                id: "Mengapa dua uplink ke dua switch distribution yang terpisah menyisakan satu link diblokir di desain Layer 2?",
                en: "Why do two uplinks to two separate distribution switches leave one blocked in a Layer 2 design?",
              },
              options: [
                { id: "CDP mematikan link duplikat", en: "CDP disables duplicate links" },
                { id: "STP mencegah loop di antara ketiga switch", en: "STP prevents a loop among the three switches" },
                { id: "HSRP hanya mengizinkan satu uplink", en: "HSRP permits only one uplink" },
                { id: "LACP menolak dua link", en: "LACP rejects two links" },
              ],
              answer: 1,
              why: {
                id: "Tiga switch membentuk segitiga Layer 2 sehingga STP memblokir satu jalur. MEC ke StackWise Virtual menghilangkan segitiga itu.",
                en: "The three switches form a Layer 2 triangle, so STP blocks one path. MEC to a StackWise Virtual pair removes the triangle.",
              },
            },
            {
              q: {
                id: "Apa manfaat utama direct internet access (DIA) di cabang SD-WAN?",
                en: "What is the main benefit of direct internet access (DIA) at an SD-WAN branch?",
              },
              options: [
                { id: "vSmart tidak lagi diperlukan", en: "vSmart is no longer required" },
                { id: "Semua trafik tidak lagi dienkripsi", en: "No traffic is encrypted any more" },
                { id: "Cabang tidak membutuhkan firewall", en: "The branch needs no firewall" },
                {
                  id: "Trafik SaaS tidak perlu melewati data center",
                  en: "SaaS traffic avoids backhaul through the data center",
                },
              ],
              answer: 3,
              why: {
                id: "DIA mengurangi latency dan beban WAN untuk aplikasi cloud. Karena cabang langsung terhubung ke internet, keamanan di cabang justru menjadi lebih penting.",
                en: "DIA reduces latency and WAN load for cloud apps. Because the branch faces the internet directly, branch security matters more, not less.",
              },
            },
            {
              q: { id: "DSCP AF31 berarti apa?", en: "What does DSCP AF31 mean?" },
              options: [
                { id: "Kelas 3, drop probability tinggi", en: "Class 3, high drop probability" },
                { id: "Kelas 31 tanpa drop probability", en: "Class 31 with no drop probability" },
                { id: "Kelas 3, drop probability rendah", en: "Class 3, low drop probability" },
                { id: "Kelas 1, drop probability menengah", en: "Class 1, medium drop probability" },
              ],
              answer: 2,
              why: {
                id: "Pada AFxy, x adalah kelas dan y adalah drop probability: 1 rendah, 2 menengah, 3 tinggi.",
                en: "In AFxy, x is the class and y is the drop probability: 1 low, 2 medium, 3 high.",
              },
            },
          ],
        },
        {
          id: "ccnp-2",
          title: {
            id: "Virtualization: hypervisor, VRF, tunnel, LISP, dan VXLAN",
            en: "Virtualization: hypervisors, VRFs, tunnels, LISP, and VXLAN",
          },
          summary: {
            id: "Memvirtualkan server, routing table, dan jalur, lalu memahami dua teknologi yang menjadi dasar fabric modern.",
            en: "Virtualizing servers, routing tables, and paths, then understanding the two technologies behind modern fabrics.",
          },
          sections: [
            {
              title: { id: "Hypervisor dan virtual switching", en: "Hypervisors and virtual switching" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Hypervisor tipe 1 dan tipe 2", en: "Type 1 and type 2 hypervisors" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "Tipe 1 (bare metal)", en: "Type 1 (bare metal)" },
                    { id: "Tipe 2 (hosted)", en: "Type 2 (hosted)" },
                  ],
                  rows: [
                    [
                      { id: "Berjalan di atas", en: "Runs on" },
                      { id: "Hardware langsung", en: "Hardware directly" },
                      { id: "Sistem operasi host", en: "A host operating system" },
                    ],
                    [
                      { id: "Performa", en: "Performance" },
                      { id: "Lebih tinggi", en: "Higher" },
                      { id: "Lebih rendah", en: "Lower" },
                    ],
                    [
                      { id: "Contoh", en: "Examples" },
                      { id: "VMware ESXi, Hyper-V, KVM", en: "VMware ESXi, Hyper-V, KVM" },
                      { id: "VirtualBox, VMware Workstation", en: "VirtualBox, VMware Workstation" },
                    ],
                    [
                      { id: "Pemakaian", en: "Use" },
                      { id: "Data center", en: "Data center" },
                      { id: "Lab dan laptop", en: "Labs and laptops" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**Virtual switch** menghubungkan VM ke jaringan fisik melalui NIC host. **Container** berbeda dari VM: ia berbagi kernel host, sehingga lebih ringan dan cepat dimulai. Untuk VM jaringan berkecepatan tinggi, **SR-IOV** memberi VM akses hampir langsung ke NIC dan melewati virtual switch.",
                    en: "A **virtual switch** connects VMs to the physical network through the host NIC. A **container** differs from a VM: it shares the host kernel, so it is lighter and starts faster. For high-speed network VMs, **SR-IOV** gives a VM near-direct access to the NIC and bypasses the virtual switch.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Pilihan jaringan untuk VM", en: "Networking options for VMs" },
                  head: [
                    { id: "Pilihan", en: "Option" },
                    { id: "Cara kerja", en: "How it works" },
                    { id: "Cocok untuk", en: "Good for" },
                  ],
                  rows: [
                    [
                      { id: "Virtual switch", en: "Virtual switch" },
                      {
                        id: "Hypervisor meneruskan frame antar VM dan ke NIC fisik",
                        en: "The hypervisor forwards frames between VMs and to the physical NIC",
                      },
                      { id: "Server umum", en: "General servers" },
                    ],
                    [
                      { id: "SR-IOV", en: "SR-IOV" },
                      { id: "NIC dibagi menjadi beberapa virtual function", en: "The NIC is split into virtual functions" },
                      { id: "Router atau firewall virtual yang cepat", en: "Fast virtual routers or firewalls" },
                    ],
                    [
                      { id: "PCI passthrough", en: "PCI passthrough" },
                      { id: "Satu NIC utuh dimiliki satu VM", en: "One VM owns an entire NIC" },
                      { id: "Performa tertinggi, tanpa berbagi", en: "Highest performance, no sharing" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Port switch fisik ke host hypervisor biasanya **trunk**, karena satu host menjalankan VM dari banyak VLAN. Setiap VM masuk ke **port group** dengan VLAN tertentu. Jika VM tidak punya koneksi, periksa tiga tempat: VLAN di port group, VLAN yang diizinkan di trunk, dan VLAN di switch.",
                    en: "The physical switch port to a hypervisor host is usually a **trunk**, because one host runs VMs from many VLANs. Each VM joins a **port group** with a specific VLAN. If a VM has no connectivity, check three places: the port group VLAN, the VLANs allowed on the trunk, and the VLAN on the switch.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Port switch ke host hypervisor", en: "Switch port to a hypervisor host" },
                  code: [
                    "SW1(config)# interface TenGigabitEthernet1/1/1",
                    "SW1(config-if)# description ESXi-01 vmnic0",
                    "SW1(config-if)# switchport mode trunk",
                    "SW1(config-if)# switchport trunk allowed vlan 10,20,30",
                    "SW1(config-if)# spanning-tree portfast trunk",
                    "SW1(config-if)# spanning-tree bpduguard enable",
                  ].join('\n'),
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "Kelebihan VM: isolasi penuh, snapshot, dan bisa pindah host saat berjalan (live migration).",
                      en: "VM strengths: full isolation, snapshots, and moving between hosts while running (live migration).",
                    },
                    {
                      id: "**NFV** menjalankan router, firewall, atau WLC sebagai VM, misalnya Catalyst 8000V dan C9800-CL.",
                      en: "**NFV** runs routers, firewalls, or WLCs as VMs, such as the Catalyst 8000V and C9800-CL.",
                    },
                  ],
                },
              ],
            },
            {
              title: { id: "VRF dan VRF-Lite", en: "VRFs and VRF-Lite" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**VRF** membuat beberapa routing table terpisah di satu router. Dua pelanggan bisa memakai subnet yang sama tanpa bentrok. **VRF-Lite** adalah VRF tanpa MPLS, dengan satu subinterface atau tunnel per VRF di setiap hop.",
                    en: "A **VRF** creates separate routing tables on one router. Two customers can use the same subnet without conflict. **VRF-Lite** is a VRF without MPLS, with one subinterface or tunnel per VRF at each hop.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "VRF dengan OSPF per VRF", en: "A VRF with per-VRF OSPF" },
                  code: [
                    "R1(config)# vrf definition CUST-A",
                    "R1(config-vrf)# address-family ipv4",
                    "R1(config-vrf-af)# exit-address-family",
                    "R1(config)# interface GigabitEthernet0/0/1.10",
                    "R1(config-subif)# encapsulation dot1Q 10",
                    "R1(config-subif)# vrf forwarding CUST-A",
                    "R1(config-subif)# ip address 10.1.1.1 255.255.255.0",
                    "R1(config)# router ospf 10 vrf CUST-A",
                    "R1(config-router)# network 10.1.1.0 0.0.0.255 area 0",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Perintah `vrf forwarding` **menghapus alamat IP** interface, jadi pasang VRF dulu, baru alamat IP.",
                    en: "The `vrf forwarding` command **removes the interface IP address**, so apply the VRF first and the IP address second.",
                  },
                },
              ],
            },
            {
              title: { id: "GRE dan IPsec", en: "GRE and IPsec" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**GRE** membungkus hampir semua protokol dan mendukung multicast, sehingga routing protocol bisa berjalan di atasnya, tetapi tidak mengenkripsi. **IPsec** memberi kerahasiaan, integritas, dan autentikasi. Gabungannya, **GRE over IPsec**, memberi keduanya. GRE menambah 24 byte (IP baru 20 + GRE 4), maka MTU 1476.",
                    en: "**GRE** wraps almost any protocol and supports multicast, so routing protocols can run over it, but it does not encrypt. **IPsec** provides confidentiality, integrity, and authentication. Together, **GRE over IPsec** gives both. GRE adds 24 bytes (new IP 20 + GRE 4), hence an MTU of 1476.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Mode dan protokol IPsec", en: "IPsec modes and protocols" },
                  head: [
                    { id: "Istilah", en: "Term" },
                    { id: "Fungsi", en: "Function" },
                  ],
                  rows: [
                    [
                      { id: "ESP (IP protocol 50)", en: "ESP (IP protocol 50)" },
                      { id: "Enkripsi, integritas, autentikasi", en: "Encryption, integrity, authentication" },
                    ],
                    [
                      { id: "AH (IP protocol 51)", en: "AH (IP protocol 51)" },
                      {
                        id: "Integritas dan autentikasi saja, tidak cocok dengan NAT",
                        en: "Integrity and authentication only, incompatible with NAT",
                      },
                    ],
                    [
                      { id: "Tunnel mode", en: "Tunnel mode" },
                      { id: "Membungkus seluruh paket IP asli", en: "Wraps the entire original IP packet" },
                    ],
                    [
                      { id: "Transport mode", en: "Transport mode" },
                      {
                        id: "Hanya melindungi payload, header IP asli tetap",
                        en: "Protects the payload only, the original IP header stays",
                      },
                    ],
                    [
                      { id: "IKEv2 (UDP 500/4500)", en: "IKEv2 (UDP 500/4500)" },
                      { id: "Negosiasi kunci dan SA", en: "Negotiates keys and SAs" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "GRE over IPsec dengan IKEv2 profile", en: "GRE over IPsec with an IKEv2 profile" },
                  code: [
                    "R1(config)# crypto ikev2 keyring KR",
                    "R1(config-ikev2-keyring)# peer R2",
                    "R1(config-ikev2-keyring-peer)# address 198.51.100.2",
                    "R1(config-ikev2-keyring-peer)# pre-shared-key LabKey123",
                    "R1(config)# crypto ikev2 profile IKE-PROF",
                    "R1(config-ikev2-profile)# match identity remote address 198.51.100.2 255.255.255.255",
                    "R1(config-ikev2-profile)# authentication remote pre-share",
                    "R1(config-ikev2-profile)# authentication local pre-share",
                    "R1(config-ikev2-profile)# keyring local KR",
                    "R1(config)# crypto ipsec transform-set TS esp-gcm 256",
                    "R1(cfg-crypto-trans)# mode transport",
                    "R1(config)# crypto ipsec profile IPSEC-PROF",
                    "R1(ipsec-profile)# set transform-set TS",
                    "R1(ipsec-profile)# set ikev2-profile IKE-PROF",
                    "R1(config)# interface Tunnel0",
                    "R1(config-if)# ip address 172.16.0.1 255.255.255.252",
                    "R1(config-if)# ip mtu 1400",
                    "R1(config-if)# ip tcp adjust-mss 1360",
                    "R1(config-if)# tunnel source GigabitEthernet0/0/0",
                    "R1(config-if)# tunnel destination 198.51.100.2",
                    "R1(config-if)# tunnel protection ipsec profile IPSEC-PROF",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "**Recursive routing** terjadi ketika rute terbaik menuju tunnel destination lewat tunnel itu sendiri. Tunnel akan flap. Perbaikannya adalah rute yang lebih spesifik ke tujuan lewat interface fisik.",
                    en: "**Recursive routing** happens when the best route to the tunnel destination points through the tunnel itself. The tunnel then flaps. The fix is a more specific route to the destination through the physical interface.",
                  },
                },
              ],
            },
            {
              title: { id: "LISP dan VXLAN", en: "LISP and VXLAN" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**LISP** memisahkan identitas (**EID**, alamat endpoint) dari lokasi (**RLOC**, alamat router). Router bertanya ke pusat pemetaan hanya saat dibutuhkan, seperti DNS, sehingga tabel routing tetap kecil dan endpoint bisa berpindah tanpa mengganti IP.",
                    en: "**LISP** separates identity (**EID**, the endpoint address) from location (**RLOC**, the router address). Routers query a mapping system only when needed, much like DNS, so routing tables stay small and endpoints can move without changing IP.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Peran di LISP", en: "LISP roles" },
                  head: [
                    { id: "Peran", en: "Role" },
                    { id: "Tugas", en: "Job" },
                  ],
                  rows: [
                    [
                      { id: "ITR", en: "ITR" },
                      {
                        id: "Membungkus paket dari site LISP menuju RLOC tujuan",
                        en: "Encapsulates packets leaving a LISP site toward the destination RLOC",
                      },
                    ],
                    [
                      { id: "ETR", en: "ETR" },
                      {
                        id: "Membuka paket dan mendaftarkan EID ke map server",
                        en: "Decapsulates packets and registers EIDs with the map server",
                      },
                    ],
                    [
                      { id: "MS (map server)", en: "MS (map server)" },
                      { id: "Menyimpan pemetaan EID ke RLOC", en: "Stores EID-to-RLOC mappings" },
                    ],
                    [
                      { id: "MR (map resolver)", en: "MR (map resolver)" },
                      { id: "Menerima map-request dari ITR", en: "Receives map-requests from ITRs" },
                    ],
                    [
                      { id: "PITR / PETR", en: "PITR / PETR" },
                      { id: "Penghubung ke jaringan non-LISP", en: "Bridges to non-LISP networks" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**VXLAN** membawa frame Ethernet di dalam UDP (port 4789) melewati jaringan Layer 3. **VNI** 24-bit memberi sekitar 16 juta segmen. **VTEP** melakukan enkapsulasi dan dekapsulasi. Overhead sekitar 50 byte, jadi naikkan MTU underlay (umumnya 9100 atau 9216).",
                    en: "**VXLAN** carries Ethernet frames inside UDP (port 4789) across a Layer 3 network. The 24-bit **VNI** gives about 16 million segments. A **VTEP** encapsulates and decapsulates. The overhead is about 50 bytes, so raise the underlay MTU (commonly 9100 or 9216).",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Alur LISP: ETR mendaftarkan EID ke map server. Saat paket pertama datang, ITR bertanya ke map resolver, menerima RLOC tujuan, menyimpannya di **map-cache**, lalu membungkus paket ke RLOC itu.",
                    en: "The LISP flow: the ETR registers its EIDs with the map server. When the first packet arrives, the ITR asks the map resolver, receives the destination RLOC, stores it in the **map-cache**, and encapsulates packets to that RLOC.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "LISP: router site (xTR) dan map server", en: "LISP: a site router (xTR) and the map server" },
                  code: [
                    "XTR1(config)# router lisp",
                    "XTR1(config-router-lisp)# database-mapping 10.1.1.0/24 192.0.2.1 priority 1 weight 100",
                    "XTR1(config-router-lisp)# ipv4 itr map-resolver 192.0.2.100",
                    "XTR1(config-router-lisp)# ipv4 itr",
                    "XTR1(config-router-lisp)# ipv4 etr map-server 192.0.2.100 key KunciLab",
                    "XTR1(config-router-lisp)# ipv4 etr",
                    "!",
                    "MSMR(config)# router lisp",
                    "MSMR(config-router-lisp)# site CABANG-1",
                    "MSMR(config-router-lisp-site)# authentication-key KunciLab",
                    "MSMR(config-router-lisp-site)# eid-prefix 10.1.1.0/24",
                    "MSMR(config-router-lisp-site)# exit",
                    "MSMR(config-router-lisp)# ipv4 map-server",
                    "MSMR(config-router-lisp)# ipv4 map-resolver",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Contoh konfigurasi VXLAN dengan EVPN ada di CCIE Chapter 5.",
                    en: "CCIE Chapter 5 has a VXLAN with EVPN configuration example.",
                  },
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show vrf",
              note: {
                id: "Nama VRF, route distinguisher, dan interface.",
                en: "VRF names, route distinguishers, and interfaces.",
              },
            },
            {
              cmd: "show ip route vrf CUST-A",
              note: { id: "Routing table khusus VRF itu.", en: "The routing table of that VRF only." },
            },
            {
              cmd: "ping vrf CUST-A 10.1.1.10",
              note: {
                id: "Tanpa kata vrf, ping memakai tabel global dan akan gagal.",
                en: "Without the vrf keyword, ping uses the global table and will fail.",
              },
            },
            {
              cmd: "show interfaces Tunnel0",
              note: {
                id: "Status, source, destination, protokol tunnel, dan MTU.",
                en: "Status, source, destination, tunnel protocol, and MTU.",
              },
            },
            {
              cmd: "show crypto ikev2 sa",
              note: { id: "Status READY berarti IKEv2 berhasil.", en: "READY means IKEv2 succeeded." },
            },
            {
              cmd: "show crypto ipsec sa",
              note: {
                id: "Counter encaps dan decaps harus naik di kedua sisi.",
                en: "The encaps and decaps counters must rise on both sides.",
              },
            },
            {
              cmd: "show ip lisp map-cache",
              note: { id: "Pemetaan EID ke RLOC yang sudah dipelajari ITR.", en: "EID-to-RLOC mappings the ITR has learned." },
            },
            {
              cmd: "show lisp site",
              note: { id: "Di map server: site dan EID yang terdaftar.", en: "On the map server: registered sites and EIDs." },
            },
          ],
          takeaways: [
            {
              id: "vrf forwarding menghapus IP interface; pasang sebelum alamat IP.",
              en: "vrf forwarding removes the interface IP; apply it before the address.",
            },
            {
              id: "GRE mendukung multicast tanpa enkripsi; IPsec melengkapinya.",
              en: "GRE supports multicast without encryption; IPsec completes it.",
            },
            {
              id: "Tunnel yang naik turun terus sering disebabkan recursive routing.",
              en: "A tunnel that keeps flapping is often caused by recursive routing.",
            },
            { id: "EID adalah siapa, RLOC adalah di mana.", en: "The EID is who, the RLOC is where." },
            {
              id: "VXLAN: UDP 4789, VNI 24-bit, overhead sekitar 50 byte.",
              en: "VXLAN: UDP 4789, 24-bit VNI, about 50 bytes of overhead.",
            },
          ],
          lab: {
            title: { id: "VRF dan GRE over IPsec antar dua kantor", en: "VRFs and GRE over IPsec between two offices" },
            goal: {
              id: "LAN pelanggan CUST-A di dua kantor dihubungkan lewat internet. Interface WAN berada di tabel global, sedangkan LAN dan tunnel berada di VRF CUST-A, sehingga recursive routing tidak terjadi.",
              en: "Customer CUST-A's LANs at two offices are connected over the internet. The WAN interfaces sit in the global table while the LANs and tunnel are in VRF CUST-A, so recursive routing cannot happen.",
            },
            topology: {
              height: 330,
              nodes: [
                {
                  name: "PC1",
                  type: "pc",
                  x: 85,
                  y: 235,
                  notes: ["10.1.1.10/24"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 250,
                  y: 90,
                  notes: ["WAN: 203.0.113.2/30", "Tu0: 172.16.0.1/30"],
                },
                {
                  name: "INET",
                  type: "cloud",
                  x: 400,
                  y: 235,
                  notes: [],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 550,
                  y: 90,
                  notes: ["WAN: 198.51.100.2/30", "Tu0: 172.16.0.2/30"],
                },
                {
                  name: "PC2",
                  type: "pc",
                  x: 715,
                  y: 235,
                  notes: ["10.2.2.10/24"],
                },
              ],
              links: [
                {
                  a: "PC1",
                  b: "R1",
                  bPort: "Gi0/0/1",
                },
                {
                  a: "R1",
                  b: "INET",
                  aPort: "Gi0/0/0",
                },
                {
                  a: "INET",
                  b: "R2",
                  bPort: "Gi0/0/0",
                },
                {
                  a: "R2",
                  b: "PC2",
                  aPort: "Gi0/0/1",
                },
                {
                  a: "R1",
                  b: "R2",
                  net: "Tunnel0",
                  kind: "tunnel",
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "vrf definition CUST-A",
                  " address-family ipv4",
                  " exit-address-family",
                  "!",
                  "crypto ikev2 keyring KR",
                  " peer R2",
                  "  address 198.51.100.2",
                  "  pre-shared-key LabKey123",
                  "!",
                  "crypto ikev2 profile IKE-PROF",
                  " match identity remote address 198.51.100.2 255.255.255.255",
                  " authentication remote pre-share",
                  " authentication local pre-share",
                  " keyring local KR",
                  "!",
                  "crypto ipsec transform-set TS esp-gcm 256",
                  " mode transport",
                  "!",
                  "crypto ipsec profile IPSEC-PROF",
                  " set transform-set TS",
                  " set ikev2-profile IKE-PROF",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description Internet",
                  " ip address 203.0.113.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description LAN CUST-A",
                  " vrf forwarding CUST-A",
                  " ip address 10.1.1.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "interface Tunnel0",
                  " vrf forwarding CUST-A",
                  " ip address 172.16.0.1 255.255.255.252",
                  " ip mtu 1400",
                  " ip tcp adjust-mss 1360",
                  " tunnel source GigabitEthernet0/0/0",
                  " tunnel destination 198.51.100.2",
                  " tunnel protection ipsec profile IPSEC-PROF",
                  "!",
                  "router ospf 10 vrf CUST-A",
                  " router-id 10.255.0.1",
                  " passive-interface GigabitEthernet0/0/1",
                  " network 172.16.0.0 0.0.0.3 area 0",
                  " network 10.1.1.0 0.0.0.255 area 0",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                ].join('\n'),
              },
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "vrf definition CUST-A",
                  " address-family ipv4",
                  " exit-address-family",
                  "!",
                  "crypto ikev2 keyring KR",
                  " peer R1",
                  "  address 203.0.113.2",
                  "  pre-shared-key LabKey123",
                  "!",
                  "crypto ikev2 profile IKE-PROF",
                  " match identity remote address 203.0.113.2 255.255.255.255",
                  " authentication remote pre-share",
                  " authentication local pre-share",
                  " keyring local KR",
                  "!",
                  "crypto ipsec transform-set TS esp-gcm 256",
                  " mode transport",
                  "!",
                  "crypto ipsec profile IPSEC-PROF",
                  " set transform-set TS",
                  " set ikev2-profile IKE-PROF",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description Internet",
                  " ip address 198.51.100.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description LAN CUST-A",
                  " vrf forwarding CUST-A",
                  " ip address 10.2.2.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "interface Tunnel0",
                  " vrf forwarding CUST-A",
                  " ip address 172.16.0.2 255.255.255.252",
                  " ip mtu 1400",
                  " ip tcp adjust-mss 1360",
                  " tunnel source GigabitEthernet0/0/0",
                  " tunnel destination 203.0.113.2",
                  " tunnel protection ipsec profile IPSEC-PROF",
                  "!",
                  "router ospf 10 vrf CUST-A",
                  " router-id 10.255.0.2",
                  " passive-interface GigabitEthernet0/0/1",
                  " network 172.16.0.0 0.0.0.3 area 0",
                  " network 10.2.2.0 0.0.0.255 area 0",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 198.51.100.1",
                ].join('\n'),
              },
              {
                device: "INET",
                title: { id: "Router yang mewakili internet", en: "The router standing in for the internet" },
                code: [
                  "hostname INET",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 203.0.113.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R2",
                  " ip address 198.51.100.1 255.255.255.252",
                  " no shutdown",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show crypto ikev2 sa` di R1 harus READY, dan `show ip ospf neighbor` menampilkan 10.255.0.2 dengan state FULL.",
                en: "`show crypto ikev2 sa` on R1 should be READY, and `show ip ospf neighbor` shows 10.255.0.2 in the FULL state.",
              },
              {
                id: "`ping vrf CUST-A 10.2.2.1 source 10.1.1.1` berhasil, lalu counter encaps dan decaps di `show crypto ipsec sa` bertambah.",
                en: "`ping vrf CUST-A 10.2.2.1 source 10.1.1.1` succeeds, and the encaps and decaps counters in `show crypto ipsec sa` increase.",
              },
              {
                id: "Tambahkan VRF CUST-B dengan LAN 10.1.1.0/24 yang sama dan tunnel kedua. Pakai kata kunci `shared` di `tunnel protection` karena kedua tunnel memakai source yang sama, serta `tunnel key` yang berbeda.",
                en: "Add VRF CUST-B with the same 10.1.1.0/24 LAN and a second tunnel. Use the `shared` keyword in `tunnel protection` because both tunnels use the same source, and a different `tunnel key`.",
              },
            ],
          },
          quiz: [
            {
              q: { id: "Hypervisor mana yang termasuk tipe 1?", en: "Which hypervisor is type 1?" },
              options: [
                { id: "VMware Workstation", en: "VMware Workstation" },
                { id: "VMware ESXi", en: "VMware ESXi" },
                { id: "Oracle VirtualBox", en: "Oracle VirtualBox" },
                { id: "VMware Fusion", en: "VMware Fusion" },
              ],
              answer: 1,
              why: {
                id: "ESXi berjalan langsung di hardware. Tiga lainnya berjalan sebagai aplikasi di atas sistem operasi host.",
                en: "ESXi runs directly on hardware. The other three run as applications on a host operating system.",
              },
            },
            {
              q: {
                id: "Apa perbedaan utama container dan virtual machine?",
                en: "What is the main difference between a container and a virtual machine?",
              },
              options: [
                { id: "VM selalu lebih cepat dimulai", en: "A VM always starts faster" },
                { id: "VM tidak memiliki sistem operasi", en: "A VM has no operating system" },
                { id: "Container selalu membutuhkan hypervisor", en: "A container always needs a hypervisor" },
                { id: "Container berbagi kernel host", en: "A container shares the host kernel" },
              ],
              answer: 3,
              why: {
                id: "VM membawa sistem operasi lengkap, sedangkan container hanya membawa aplikasi dan library sehingga lebih ringan.",
                en: "A VM carries a full operating system, while a container carries only the application and libraries, so it is lighter.",
              },
            },
            {
              q: {
                id: "Setelah vrf forwarding CUST-A diterapkan pada interface yang sudah punya IP, apa yang terjadi?",
                en: "What happens after vrf forwarding CUST-A is applied to an interface that already has an IP address?",
              },
              options: [
                { id: "Alamat IP disalin ke dua tabel", en: "The IP address is copied to both tables" },
                { id: "Interface masuk err-disabled", en: "The interface goes err-disabled" },
                { id: "Alamat IP interface dihapus", en: "The interface IP address is removed" },
                { id: "Perintah ditolak oleh IOS", en: "IOS rejects the command" },
              ],
              answer: 2,
              why: {
                id: "IOS menghapus IP karena interface berpindah routing table. Alamat harus dikonfigurasi ulang setelahnya.",
                en: "IOS removes the IP because the interface moves to another routing table. The address must be configured again.",
              },
            },
            {
              q: {
                id: "Dua pelanggan memakai 10.1.1.0/24 pada router yang sama. Teknologi apa yang memungkinkannya?",
                en: "Two customers use 10.1.1.0/24 on the same router. Which technology makes this possible?",
              },
              options: [
                { id: "VRF", en: "VRF" },
                { id: "PVLAN", en: "PVLAN" },
                { id: "EtherChannel", en: "EtherChannel" },
                { id: "HSRP", en: "HSRP" },
              ],
              answer: 0,
              why: {
                id: "Setiap VRF memiliki routing table sendiri, jadi prefix yang sama bisa ada di keduanya tanpa bentrok.",
                en: "Each VRF has its own routing table, so the same prefix can exist in both without conflict.",
              },
            },
            {
              q: {
                id: "Apa kelemahan GRE jika dipakai sendirian lewat internet?",
                en: "What is the weakness of GRE when used alone over the internet?",
              },
              options: [
                { id: "Hanya bekerja di Layer 2", en: "It works only at Layer 2" },
                { id: "Tidak mendukung multicast", en: "It does not support multicast" },
                { id: "Tidak bisa membawa IPv6", en: "It cannot carry IPv6" },
                { id: "Tidak ada enkripsi", en: "It has no encryption" },
              ],
              answer: 3,
              why: {
                id: "GRE membawa multicast dan banyak protokol, tetapi isinya terbaca jelas. IPsec menambahkan enkripsi dan integritas.",
                en: "GRE carries multicast and many protocols, but the content is readable. IPsec adds encryption and integrity.",
              },
            },
            {
              q: {
                id: "Berapa MTU IP default tunnel GRE di atas interface dengan MTU 1500?",
                en: "What is the default IP MTU of a GRE tunnel over an interface with MTU 1500?",
              },
              options: [
                { id: "1400", en: "1400" },
                { id: "1492", en: "1492" },
                { id: "1476", en: "1476" },
                { id: "1500", en: "1500" },
              ],
              answer: 2,
              why: {
                id: "GRE menambah 24 byte: 20 byte header IP baru dan 4 byte header GRE. Nilai 1492 terkait dengan PPPoE.",
                en: "GRE adds 24 bytes: a new 20-byte IP header and a 4-byte GRE header. The value 1492 relates to PPPoE.",
              },
            },
            {
              q: {
                id: "Log menampilkan \"Tunnel0 temporarily disabled due to recursive routing\". Apa solusinya?",
                en: "The log shows \"Tunnel0 temporarily disabled due to recursive routing\". What is the fix?",
              },
              options: [
                { id: "Naikkan ip mtu pada tunnel", en: "Raise the ip mtu on the tunnel" },
                { id: "Ganti tunnel key di satu sisi", en: "Change the tunnel key on one side" },
                {
                  id: "Pastikan rute ke tunnel destination tidak lewat tunnel",
                  en: "Make sure the route to the tunnel destination avoids the tunnel",
                },
                { id: "Matikan CEF secara global", en: "Disable CEF globally" },
              ],
              answer: 2,
              why: {
                id: "Router mempelajari jalur ke destination melalui tunnel itu sendiri. Tambahkan static route spesifik lewat interface fisik, atau filter prefix itu dari routing protocol di tunnel.",
                en: "The router learned the path to the destination through the tunnel itself. Add a specific static route via the physical interface, or filter that prefix from the tunnel's routing protocol.",
              },
            },
            {
              q: { id: "Protokol IPsec mana yang mengenkripsi payload?", en: "Which IPsec protocol encrypts the payload?" },
              options: [
                { id: "GRE", en: "GRE" },
                { id: "ESP", en: "ESP" },
                { id: "IKE", en: "IKE" },
                { id: "AH", en: "AH" },
              ],
              answer: 1,
              why: {
                id: "ESP (IP protocol 50) mengenkripsi dan mengautentikasi. AH hanya memberi integritas dan autentikasi, dan IKE menegosiasikan kunci.",
                en: "ESP (IP protocol 50) encrypts and authenticates. AH gives only integrity and authentication, and IKE negotiates keys.",
              },
            },
            {
              q: {
                id: "Mengapa GRE over IPsec sering memakai transport mode?",
                en: "Why does GRE over IPsec often use transport mode?",
              },
              options: [
                { id: "Menghemat 20 byte header IP tambahan", en: "It saves a 20-byte extra IP header" },
                { id: "Enkripsinya lebih kuat", en: "Its encryption is stronger" },
                { id: "Hanya mode itu yang mendukung IKEv2", en: "Only that mode supports IKEv2" },
                { id: "Mode itu menyembunyikan IP peer", en: "It hides the peer IP addresses" },
              ],
              answer: 0,
              why: {
                id: "GRE sudah menambahkan header IP baru, jadi tunnel mode akan menduplikasinya. Kekuatan enkripsi di kedua mode sama.",
                en: "GRE already adds a new IP header, so tunnel mode would duplicate it. Encryption strength is the same in both modes.",
              },
            },
            {
              q: {
                id: "Port UDP mana yang dipakai IKE saat NAT terdeteksi di jalur?",
                en: "Which UDP port does IKE use when NAT is detected in the path?",
              },
              options: [
                { id: "500", en: "500" },
                { id: "4789", en: "4789" },
                { id: "4500", en: "4500" },
                { id: "1701", en: "1701" },
              ],
              answer: 2,
              why: {
                id: "IKE dimulai di UDP 500 lalu pindah ke 4500 (NAT-T), dan ESP dibungkus di dalam UDP itu. 4789 adalah VXLAN dan 1701 adalah L2TP.",
                en: "IKE starts on UDP 500, then moves to 4500 (NAT-T), and ESP is wrapped inside that UDP. 4789 is VXLAN and 1701 is L2TP.",
              },
            },
            {
              q: { id: "Dalam LISP, apa yang dimaksud RLOC?", en: "In LISP, what is an RLOC?" },
              options: [
                { id: "Alamat IP endpoint itu sendiri", en: "The endpoint's own IP address" },
                { id: "Alamat router tempat endpoint berada", en: "The address of the router where an endpoint sits" },
                { id: "Nomor instance VRF", en: "The VRF instance number" },
                { id: "MAC address virtual gateway", en: "The gateway's virtual MAC address" },
              ],
              answer: 1,
              why: {
                id: "RLOC menunjukkan lokasi dan EID menunjukkan identitas. Saat host pindah, EID tetap dan RLOC berganti.",
                en: "The RLOC indicates location and the EID identity. When a host moves, the EID stays and the RLOC changes.",
              },
            },
            {
              q: {
                id: "Perangkat LISP mana yang mendaftarkan EID ke map server?",
                en: "Which LISP device registers EIDs with the map server?",
              },
              options: [
                { id: "ETR", en: "ETR" },
                { id: "PITR", en: "PITR" },
                { id: "ITR", en: "ITR" },
                { id: "Map resolver", en: "Map resolver" },
              ],
              answer: 0,
              why: {
                id: "ETR mengirim map-register untuk EID di belakangnya. ITR mengirim map-request saat perlu mencari tujuan.",
                en: "The ETR sends map-registers for the EIDs behind it. The ITR sends map-requests when it needs to find a destination.",
              },
            },
            {
              q: { id: "Berapa ukuran VNI pada header VXLAN?", en: "How large is the VNI in the VXLAN header?" },
              options: [
                { id: "24 bit", en: "24 bits" },
                { id: "12 bit", en: "12 bits" },
                { id: "32 bit", en: "32 bits" },
                { id: "16 bit", en: "16 bits" },
              ],
              answer: 0,
              why: {
                id: "24 bit memberi sekitar 16 juta segmen, jauh di atas 4094 VLAN dari field 12-bit.",
                en: "24 bits give about 16 million segments, far beyond the 4094 VLANs of a 12-bit field.",
              },
            },
            {
              q: {
                id: "Protokol transport dan port apa yang dipakai VXLAN secara standar?",
                en: "Which transport protocol and port does VXLAN use by standard?",
              },
              options: [
                { id: "TCP 4789", en: "TCP 4789" },
                { id: "UDP 4789", en: "UDP 4789" },
                { id: "UDP 6081", en: "UDP 6081" },
                { id: "UDP 4341", en: "UDP 4341" },
              ],
              answer: 1,
              why: {
                id: "IANA menetapkan UDP 4789 untuk VXLAN. UDP 4341 adalah data plane LISP dan 6081 adalah Geneve.",
                en: "IANA assigned UDP 4789 to VXLAN. UDP 4341 is the LISP data plane and 6081 is Geneve.",
              },
            },
            {
              q: { id: "Fungsi perangkat VTEP adalah?", en: "What is the function of a VTEP?" },
              options: [
                { id: "Membungkus dan membuka frame VXLAN", en: "Encapsulates and decapsulates VXLAN frames" },
                { id: "Mengenkripsi trafik antar VRF", en: "Encrypts traffic between VRFs" },
                { id: "Memilih root bridge untuk overlay", en: "Elects the root bridge for the overlay" },
                { id: "Membagikan alamat IP ke VM", en: "Assigns IP addresses to VMs" },
              ],
              answer: 0,
              why: {
                id: "VTEP berada di tepi overlay dan memiliki IP di underlay. VXLAN sendiri tidak menyediakan enkripsi.",
                en: "A VTEP sits at the overlay edge and has an IP in the underlay. VXLAN itself provides no encryption.",
              },
            },
            {
              q: {
                id: "Ping antar VTEP berhasil, tetapi transfer file besar di overlay gagal. Apa yang diperiksa lebih dulu?",
                en: "Pings between VTEPs work, but large file transfers over the overlay fail. What should you check first?",
              },
              options: [
                { id: "Versi SNMP", en: "The SNMP version" },
                { id: "MTU underlay", en: "The underlay MTU" },
                { id: "Zona waktu NTP", en: "The NTP time zone" },
                { id: "STP priority di overlay", en: "STP priority in the overlay" },
              ],
              answer: 1,
              why: {
                id: "VXLAN menambah sekitar 50 byte, sehingga frame penuh 1500 byte melebihi MTU underlay default dan dibuang.",
                en: "VXLAN adds about 50 bytes, so full 1500-byte frames exceed a default underlay MTU and are dropped.",
              },
            },
            {
              q: {
                id: "VRF-Lite berbeda dari MPLS L3VPN karena VRF-Lite?",
                en: "VRF-Lite differs from MPLS L3VPN because VRF-Lite?",
              },
              options: [
                { id: "Mewajibkan enkripsi di setiap link", en: "Requires encryption on every link" },
                { id: "Hanya mendukung satu VRF per router", en: "Supports only one VRF per router" },
                { id: "Tidak mendukung routing protocol dinamis", en: "Does not support dynamic routing protocols" },
                { id: "Tidak memakai label MPLS atau MP-BGP VPNv4", en: "Uses no MPLS labels or MP-BGP VPNv4" },
              ],
              answer: 3,
              why: {
                id: "VRF-Lite memperluas VRF hop demi hop dengan subinterface atau tunnel. OSPF, EIGRP, dan BGP tetap bisa berjalan di dalam VRF.",
                en: "VRF-Lite extends VRFs hop by hop with subinterfaces or tunnels. OSPF, EIGRP, and BGP can still run inside a VRF.",
              },
            },
            {
              q: {
                id: "Teknologi mana yang memberi VM akses hampir langsung ke NIC fisik?",
                en: "Which technology gives a VM near-direct access to a physical NIC?",
              },
              options: [
                { id: "VSS", en: "VSS" },
                { id: "VTP", en: "VTP" },
                { id: "NAT", en: "NAT" },
                { id: "SR-IOV", en: "SR-IOV" },
              ],
              answer: 3,
              why: {
                id: "SR-IOV membagi NIC menjadi virtual function yang diberikan ke VM, melewati virtual switch dan mengurangi beban CPU.",
                en: "SR-IOV splits a NIC into virtual functions assigned to VMs, bypassing the virtual switch and reducing CPU load.",
              },
            },
            {
              q: {
                id: "show crypto ipsec sa menampilkan encaps naik tetapi decaps tetap 0. Apa artinya?",
                en: "show crypto ipsec sa shows encaps rising but decaps at 0. What does this mean?",
              },
              options: [
                { id: "Trafik tidak cocok dengan kebijakan enkripsi", en: "Traffic does not match the encryption policy" },
                { id: "Transform-set tidak dikenal kedua sisi", en: "The transform-set is unknown to both sides" },
                { id: "Fase IKE belum pernah berhasil", en: "The IKE phase never succeeded" },
                {
                  id: "Paket dikirim terenkripsi tetapi tidak ada balasan masuk",
                  en: "Packets leave encrypted but nothing comes back",
                },
              ],
              answer: 3,
              why: {
                id: "SA sudah terbentuk karena encaps bertambah. Periksa sisi seberang: routing balik, ACL, atau firewall yang memblokir ESP.",
                en: "The SA exists because encaps increase. Check the far side: return routing, ACLs, or a firewall blocking ESP.",
              },
            },
            {
              q: {
                id: "Mengapa ip tcp adjust-mss dipasang pada interface tunnel?",
                en: "Why is ip tcp adjust-mss configured on a tunnel interface?",
              },
              options: [
                { id: "Mengaktifkan multicast di tunnel", en: "To enable multicast on the tunnel" },
                { id: "Membatasi jumlah sesi TCP", en: "To limit the number of TCP sessions" },
                { id: "Mencegah segment TCP melebihi MTU tunnel", en: "To keep TCP segments within the tunnel MTU" },
                { id: "Mempercepat negosiasi IKE", en: "To speed up IKE negotiation" },
              ],
              answer: 2,
              why: {
                id: "Router mengubah MSS pada SYN sehingga kedua host mengirim segment yang muat setelah ditambah header tunnel.",
                en: "The router rewrites the MSS in the SYN so both hosts send segments that still fit after tunnel headers are added.",
              },
            },
          ],
        },
        {
          id: "ccnp-3",
          title: { id: "Infrastructure: switching dan routing lanjut", en: "Infrastructure: advanced switching and routing" },
          summary: {
            id: "RSTP dan MST, EIGRP dibandingkan OSPF, OSPF multi-area untuk IPv4 dan IPv6, pemilihan jalur eBGP, dan policy-based routing.",
            en: "RSTP and MST, EIGRP compared with OSPF, multi-area OSPF for IPv4 and IPv6, eBGP path selection, and policy-based routing.",
          },
          sections: [
            {
              title: { id: "RSTP dan MST", en: "RSTP and MST" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**RSTP** (802.1w) konvergen cepat karena port designated dan root pada link point-to-point bernegosiasi lewat **proposal/agreement**, tanpa menunggu timer. **MST** (802.1s) memetakan banyak VLAN ke beberapa instance, sehingga 1000 VLAN tidak membutuhkan 1000 pohon STP.",
                    en: "**RSTP** (802.1w) converges fast because designated and root ports on point-to-point links negotiate with **proposal/agreement** instead of waiting for timers. **MST** (802.1s) maps many VLANs to a few instances, so 1000 VLANs do not need 1000 spanning trees.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Dua switch berada di **region MST** yang sama jika **nama**, **revision number**, dan **pemetaan VLAN ke instance** identik. Di luar region, MST terlihat sebagai satu switch lewat instance 0 (IST).",
                    en: "Two switches share an **MST region** when the **name**, **revision number**, and **VLAN-to-instance mapping** are identical. From outside, the region looks like a single switch through instance 0 (the IST).",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Konfigurasi MST", en: "MST configuration" },
                  code: [
                    "SW1(config)# spanning-tree mode mst",
                    "SW1(config)# spanning-tree mst configuration",
                    "SW1(config-mst)# name CAMPUS",
                    "SW1(config-mst)# revision 1",
                    "SW1(config-mst)# instance 1 vlan 10-19",
                    "SW1(config-mst)# instance 2 vlan 20-29",
                    "SW1(config)# spanning-tree mst 1 root primary",
                    "SW1(config)# spanning-tree mst 2 root secondary",
                  ].join('\n'),
                },
                {
                  type: "table",
                  caption: { id: "Fitur perlindungan STP", en: "STP protection features" },
                  head: [
                    { id: "Fitur", en: "Feature" },
                    { id: "Reaksi", en: "Reaction" },
                    { id: "Pasang di", en: "Place on" },
                  ],
                  rows: [
                    [
                      { id: "BPDU Guard", en: "BPDU Guard" },
                      { id: "err-disabled saat BPDU masuk", en: "err-disabled when a BPDU arrives" },
                      { id: "Port endpoint", en: "Endpoint ports" },
                    ],
                    [
                      { id: "Root Guard", en: "Root Guard" },
                      { id: "root-inconsistent saat BPDU lebih baik masuk", en: "root-inconsistent on a superior BPDU" },
                      { id: "Port designated ke arah access", en: "Designated ports toward access" },
                    ],
                    [
                      { id: "Loop Guard", en: "Loop Guard" },
                      { id: "loop-inconsistent saat BPDU berhenti datang", en: "loop-inconsistent when BPDUs stop" },
                      { id: "Root dan alternate port", en: "Root and alternate ports" },
                    ],
                    [
                      { id: "UDLD", en: "UDLD" },
                      { id: "Mendeteksi link satu arah", en: "Detects one-way links" },
                      { id: "Link fiber", en: "Fiber links" },
                    ],
                  ],
                },
              ],
            },
            {
              title: { id: "EIGRP dan OSPF", en: "EIGRP and OSPF" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "EIGRP dibandingkan OSPF", en: "EIGRP compared with OSPF" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "EIGRP", en: "EIGRP" },
                    { id: "OSPF", en: "OSPF" },
                  ],
                  rows: [
                    [
                      { id: "Jenis", en: "Type" },
                      { id: "Advanced distance vector", en: "Advanced distance vector" },
                      { id: "Link-state", en: "Link-state" },
                    ],
                    [
                      { id: "Algoritma", en: "Algorithm" },
                      { id: "DUAL", en: "DUAL" },
                      { id: "SPF (Dijkstra)", en: "SPF (Dijkstra)" },
                    ],
                    [
                      { id: "Metric", en: "Metric" },
                      { id: "Bandwidth + delay (default)", en: "Bandwidth + delay (default)" },
                      { id: "Cost dari bandwidth", en: "Cost from bandwidth" },
                    ],
                    [
                      { id: "Unequal-cost load balancing", en: "Unequal-cost load balancing" },
                      { id: "Ya, dengan variance", en: "Yes, with variance" },
                      { id: "Tidak", en: "No" },
                    ],
                    [
                      { id: "Summarization", en: "Summarization" },
                      { id: "Di interface mana pun", en: "On any interface" },
                      { id: "Hanya di ABR dan ASBR", en: "Only at ABRs and ASBRs" },
                    ],
                    [
                      { id: "Transport", en: "Transport" },
                      { id: "IP protocol 88", en: "IP protocol 88" },
                      { id: "IP protocol 89", en: "IP protocol 89" },
                    ],
                    [
                      { id: "AD", en: "AD" },
                      { id: "90 internal, 170 external", en: "90 internal, 170 external" },
                      { id: "110", en: "110" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Dalam EIGRP, **feasible distance (FD)** adalah metric terbaik menuju tujuan dan **reported distance (RD)** adalah metric yang dilaporkan tetangga. Tetangga menjadi **feasible successor** jika RD-nya lebih kecil dari FD (**feasibility condition**), sehingga dapat mengambil alih tanpa query. Pembahasan lengkap EIGRP ada di Chapter 9.",
                    en: "In EIGRP, the **feasible distance (FD)** is the best metric to a destination and the **reported distance (RD)** is the metric a neighbor reports. A neighbor becomes a **feasible successor** when its RD is lower than the FD (the **feasibility condition**), so it can take over without queries. Chapter 9 covers EIGRP in full.",
                  },
                },
              ],
            },
            {
              title: { id: "OSPFv2 dan OSPFv3 multi-area", en: "Multi-area OSPFv2 and OSPFv3" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Area membatasi penyebaran LSA dan perhitungan SPF. Semua area harus terhubung ke **area 0**. **ABR** berada di perbatasan area, **ASBR** membawa rute dari luar OSPF.",
                    en: "Areas limit LSA flooding and SPF work. Every area must connect to **area 0**. An **ABR** sits on area borders and an **ASBR** brings in routes from outside OSPF.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Tipe LSA OSPFv2", en: "OSPFv2 LSA types" },
                  head: [
                    { id: "Tipe", en: "Type" },
                    { id: "Nama", en: "Name" },
                    { id: "Dibuat oleh", en: "Created by" },
                    { id: "Isi", en: "Content" },
                  ],
                  rows: [
                    [
                      { id: "1", en: "1" },
                      { id: "Router", en: "Router" },
                      { id: "Setiap router", en: "Every router" },
                      { id: "Link dan cost dalam area", en: "Links and costs within the area" },
                    ],
                    [
                      { id: "2", en: "2" },
                      { id: "Network", en: "Network" },
                      { id: "DR", en: "DR" },
                      { id: "Router di segmen broadcast", en: "Routers on a broadcast segment" },
                    ],
                    [
                      { id: "3", en: "3" },
                      { id: "Summary", en: "Summary" },
                      { id: "ABR", en: "ABR" },
                      { id: "Prefix dari area lain", en: "Prefixes from other areas" },
                    ],
                    [
                      { id: "4", en: "4" },
                      { id: "ASBR summary", en: "ASBR summary" },
                      { id: "ABR", en: "ABR" },
                      { id: "Lokasi ASBR", en: "Location of an ASBR" },
                    ],
                    [
                      { id: "5", en: "5" },
                      { id: "External", en: "External" },
                      { id: "ASBR", en: "ASBR" },
                      { id: "Rute redistribusi", en: "Redistributed routes" },
                    ],
                    [
                      { id: "7", en: "7" },
                      { id: "NSSA external", en: "NSSA external" },
                      { id: "ASBR di NSSA", en: "ASBR in an NSSA" },
                      { id: "Diubah menjadi tipe 5 oleh ABR", en: "Converted to type 5 by the ABR" },
                    ],
                  ],
                },
                {
                  type: "table",
                  caption: { id: "LSA yang diizinkan per jenis area", en: "LSAs allowed per area type" },
                  head: [
                    { id: "Jenis area", en: "Area type" },
                    { id: "Tipe 3", en: "Type 3" },
                    { id: "Tipe 5", en: "Type 5" },
                    { id: "Tipe 7", en: "Type 7" },
                  ],
                  rows: [
                    [
                      { id: "Normal", en: "Normal" },
                      { id: "Ya", en: "Yes" },
                      { id: "Ya", en: "Yes" },
                      { id: "Tidak", en: "No" },
                    ],
                    [
                      { id: "Stub", en: "Stub" },
                      { id: "Ya", en: "Yes" },
                      { id: "Tidak, diganti default route", en: "No, replaced by a default route" },
                      { id: "Tidak", en: "No" },
                    ],
                    [
                      { id: "Totally stubby", en: "Totally stubby" },
                      { id: "Hanya default route", en: "Default route only" },
                      { id: "Tidak", en: "No" },
                      { id: "Tidak", en: "No" },
                    ],
                    [
                      { id: "NSSA", en: "NSSA" },
                      { id: "Ya", en: "Yes" },
                      { id: "Tidak", en: "No" },
                      { id: "Ya", en: "Yes" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "OSPFv2 dan OSPFv3 dengan address family", en: "OSPFv2 and OSPFv3 with address families" },
                  code: [
                    "ABR1(config)# router ospf 1",
                    "ABR1(config-router)# area 1 range 10.1.0.0 255.255.0.0",
                    "ABR1(config-router)# area 2 stub no-summary",
                    "!",
                    "ABR1(config)# router ospfv3 1",
                    "ABR1(config-router)# router-id 1.1.1.1",
                    "ABR1(config-router)# address-family ipv6 unicast",
                    "ABR1(config-router-af)# area 1 range 2001:db8:1::/48",
                    "ABR1(config)# interface GigabitEthernet0/0/1",
                    "ABR1(config-if)# ospfv3 1 ipv6 area 1",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "OSPFv3 memakai link-local sebagai next hop, router ID tetap 32-bit, dan memisahkan prefix ke LSA tipe 8 dan 9. Dengan address family, satu proses melayani IPv4 dan IPv6.",
                    en: "OSPFv3 uses link-local next hops, keeps a 32-bit router ID, and moves prefixes into LSA types 8 and 9. With address families, one process serves IPv4 and IPv6.",
                  },
                },
              ],
            },
            {
              title: { id: "eBGP dan policy-based routing", en: "eBGP and policy-based routing" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "BGP memilih jalur berdasarkan atribut, bukan bandwidth. Urutan yang paling penting: **weight** tertinggi, **local preference** tertinggi, rute yang dibuat sendiri, **AS path** terpendek, **origin** terendah, **MED** terendah, eBGP di atas iBGP, metric IGP ke next hop terendah, lalu router ID terendah. Pembahasan lengkap eBGP dan iBGP ada di Chapter 7.",
                    en: "BGP picks paths by attributes, not bandwidth. The key order is: highest **weight**, highest **local preference**, locally originated, shortest **AS path**, lowest **origin**, lowest **MED**, eBGP over iBGP, lowest IGP metric to the next hop, then lowest router ID. Chapter 7 covers eBGP and iBGP in full.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "eBGP dengan local preference dan PBR", en: "eBGP with local preference, and PBR" },
                  code: [
                    "R1(config)# router bgp 65001",
                    "R1(config-router)# neighbor 203.0.113.1 remote-as 65010",
                    "R1(config-router)# address-family ipv4",
                    "R1(config-router-af)# network 192.0.2.0 mask 255.255.255.0",
                    "R1(config-router-af)# neighbor 203.0.113.1 activate",
                    "R1(config-router-af)# neighbor 203.0.113.1 route-map PREFER-ISP1 in",
                    "R1(config)# route-map PREFER-ISP1 permit 10",
                    "R1(config-route-map)# set local-preference 200",
                    "!",
                    "R1(config)# ip access-list extended GUEST",
                    "R1(config-ext-nacl)# permit ip 10.99.0.0 0.0.255.255 any",
                    "R1(config)# route-map PBR-GUEST permit 10",
                    "R1(config-route-map)# match ip address GUEST",
                    "R1(config-route-map)# set ip next-hop 198.51.100.1",
                    "R1(config)# interface GigabitEthernet0/0/3",
                    "R1(config-if)# ip policy route-map PBR-GUEST",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "**PBR** meneruskan paket berdasarkan sumber, protokol, atau ukuran sebelum routing table diperiksa. Paket yang tidak cocok kembali ke routing biasa. PBR dipasang di interface tempat paket **masuk**.",
                    en: "**PBR** forwards packets by source, protocol, or size before the routing table is consulted. Packets that do not match fall back to normal routing. PBR is applied on the interface where packets **enter**.",
                  },
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show spanning-tree mst configuration",
              note: { id: "Nama region, revision, dan pemetaan instance.", en: "Region name, revision, and instance mapping." },
            },
            {
              cmd: "show ip eigrp topology all-links",
              note: {
                id: "Successor, feasible successor, dan jalur yang gagal feasibility condition.",
                en: "Successors, feasible successors, and paths that fail the feasibility condition.",
              },
            },
            {
              cmd: "show ip ospf database",
              note: { id: "Isi LSDB per tipe LSA.", en: "LSDB contents by LSA type." },
            },
            {
              cmd: "show ospfv3 neighbor",
              note: { id: "Neighbor OSPFv3 untuk setiap address family.", en: "OSPFv3 neighbors for each address family." },
            },
            {
              cmd: "show ip bgp summary",
              note: {
                id: "Angka di kolom State/PfxRcd berarti Established; kata Idle atau Active berarti belum.",
                en: "A number in State/PfxRcd means Established; Idle or Active means it is not up.",
              },
            },
            {
              cmd: "show ip bgp 198.18.0.0",
              note: {
                id: "Semua jalur, atribut, dan jalur \"best\".",
                en: "All paths, their attributes, and which one is \"best\".",
              },
            },
            {
              cmd: "show route-map PBR-GUEST",
              note: { id: "Jumlah paket yang cocok dengan kebijakan.", en: "Packet matches for the policy." },
            },
          ],
          takeaways: [
            {
              id: "Region MST butuh nama, revision, dan pemetaan VLAN yang persis sama.",
              en: "An MST region needs exactly the same name, revision, and VLAN mapping.",
            },
            {
              id: "Feasible successor: reported distance tetangga < feasible distance saat ini.",
              en: "Feasible successor: neighbor's reported distance < current feasible distance.",
            },
            {
              id: "OSPF hanya bisa meringkas di ABR (area range) dan ASBR (summary-address).",
              en: "OSPF can summarize only at ABRs (area range) and ASBRs (summary-address).",
            },
            {
              id: "Local preference memengaruhi trafik keluar; AS path prepend dan MED memengaruhi trafik masuk.",
              en: "Local preference influences outbound traffic; AS path prepending and MED influence inbound traffic.",
            },
            {
              id: "State BGP \"Active\" berarti sesi TCP belum berhasil, bukan sesi yang aktif.",
              en: "BGP state \"Active\" means the TCP session has not succeeded, not that it is up.",
            },
          ],
          lab: {
            title: { id: "OSPF multi-area dengan dua ISP dan PBR", en: "Multi-area OSPF with two ISPs and PBR" },
            goal: {
              id: "R2 adalah ABR yang meringkas area 1 menjadi 192.0.2.0/24. R1 memilih ISP1 dengan local preference 200, tetapi trafik tamu (192.0.2.128/25) dikirim ke ISP2 dengan PBR.",
              en: "R2 is the ABR and summarizes area 1 into 192.0.2.0/24. R1 prefers ISP1 with local preference 200, but guest traffic (192.0.2.128/25) goes to ISP2 through PBR.",
            },
            topology: {
              height: 360,
              nodes: [
                {
                  name: "ISP1",
                  type: "router",
                  x: 705,
                  y: 65,
                  notes: ["AS 65010"],
                },
                {
                  name: "ISP2",
                  type: "router",
                  x: 705,
                  y: 295,
                  notes: ["AS 65020"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 500,
                  y: 180,
                  notes: ["AS 65001"],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 300,
                  y: 180,
                  notes: ["ABR"],
                },
                {
                  name: "R3",
                  type: "router",
                  x: 106,
                  y: 180,
                  notes: ["Gi0/0/1: 192.0.2.1/25", "Gi0/0/2: 192.0.2.129/25"],
                },
              ],
              links: [
                {
                  a: "R1",
                  b: "ISP1",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "203.0.113.0/30",
                },
                {
                  a: "R1",
                  b: "ISP2",
                  aPort: "Gi0/0/2",
                  bPort: "Gi0/0/0",
                  net: "198.51.100.0/30",
                },
                {
                  a: "R2",
                  b: "R1",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/1",
                  net: "10.0.12.0/30",
                },
                {
                  a: "R3",
                  b: "R2",
                },
              ],
              zones: [
                {
                  x: 305,
                  y: 110,
                  w: 250,
                  h: 150,
                  label: { id: "Area 0", en: "Area 0" },
                },
                {
                  x: 5,
                  y: 110,
                  w: 290,
                  h: 150,
                  label: { id: "Area 1", en: "Area 1" },
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description ISP1",
                  " ip address 203.0.113.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R2",
                  " ip address 10.0.12.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " ip policy route-map PBR-GUEST",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description ISP2",
                  " ip address 198.51.100.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 1.1.1.1",
                  " network 10.0.12.0 0.0.0.3 area 0",
                  " default-information originate",
                  "!",
                  "ip prefix-list OUR-NET seq 5 permit 192.0.2.0/24",
                  "!",
                  "route-map ISP1-IN permit 10",
                  " set local-preference 200",
                  "route-map ISP-OUT permit 10",
                  " match ip address prefix-list OUR-NET",
                  "!",
                  "router bgp 65001",
                  " bgp router-id 1.1.1.1",
                  " neighbor 203.0.113.1 remote-as 65010",
                  " neighbor 198.51.100.1 remote-as 65020",
                  " address-family ipv4",
                  "  network 192.0.2.0 mask 255.255.255.0",
                  "  neighbor 203.0.113.1 activate",
                  "  neighbor 203.0.113.1 route-map ISP1-IN in",
                  "  neighbor 203.0.113.1 route-map ISP-OUT out",
                  "  neighbor 198.51.100.1 activate",
                  "  neighbor 198.51.100.1 route-map ISP-OUT out",
                  "!",
                  "ip access-list extended GUEST",
                  " permit ip 192.0.2.128 0.0.0.127 any",
                  "!",
                  "route-map PBR-GUEST permit 10",
                  " match ip address GUEST",
                  " set ip next-hop 198.51.100.1",
                ].join('\n'),
              },
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 10.0.12.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3",
                  " ip address 10.0.23.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 2.2.2.2",
                  " area 1 range 192.0.2.0 255.255.255.0",
                  " network 10.0.12.0 0.0.0.3 area 0",
                  " network 10.0.23.0 0.0.0.3 area 1",
                ].join('\n'),
              },
              {
                device: "R3",
                code: [
                  "hostname R3",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R2",
                  " ip address 10.0.23.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description Staff LAN",
                  " ip address 192.0.2.1 255.255.255.128",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description Guest LAN",
                  " ip address 192.0.2.129 255.255.255.128",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 3.3.3.3",
                  " passive-interface GigabitEthernet0/0/1",
                  " passive-interface GigabitEthernet0/0/2",
                  " network 10.0.23.0 0.0.0.3 area 1",
                  " network 192.0.2.0 0.0.0.255 area 1",
                ].join('\n'),
              },
              {
                device: "ISP1",
                code: [
                  "hostname ISP1",
                  "!",
                  "interface Loopback0",
                  " description Test address",
                  " ip address 8.8.8.8 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description Customer R1",
                  " ip address 203.0.113.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router bgp 65010",
                  " bgp router-id 203.0.113.1",
                  " neighbor 203.0.113.2 remote-as 65001",
                  " address-family ipv4",
                  "  network 8.8.8.8 mask 255.255.255.255",
                  "  neighbor 203.0.113.2 activate",
                  "  neighbor 203.0.113.2 default-originate",
                ].join('\n'),
              },
              {
                device: "ISP2",
                code: [
                  "hostname ISP2",
                  "!",
                  "interface Loopback0",
                  " description Test address",
                  " ip address 9.9.9.9 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description Customer R1",
                  " ip address 198.51.100.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router bgp 65020",
                  " bgp router-id 198.51.100.1",
                  " neighbor 198.51.100.2 remote-as 65001",
                  " address-family ipv4",
                  "  network 9.9.9.9 mask 255.255.255.255",
                  "  neighbor 198.51.100.2 activate",
                  "  neighbor 198.51.100.2 default-originate",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show ip route ospf` di R1 menampilkan satu rute O IA 192.0.2.0/24, bukan dua rute /25.",
                en: "`show ip route ospf` on R1 shows one O IA 192.0.2.0/24 route instead of two /25s.",
              },
              {
                id: "`show ip bgp 0.0.0.0` di R1 memilih ISP1 karena local preference 200.",
                en: "`show ip bgp 0.0.0.0` on R1 selects ISP1 because of local preference 200.",
              },
              {
                id: "Dari R3, `ping 9.9.9.9 source GigabitEthernet0/0/2` menaikkan counter di `show route-map PBR-GUEST` milik R1.",
                en: "From R3, `ping 9.9.9.9 source GigabitEthernet0/0/2` increases the counter in `show route-map PBR-GUEST` on R1.",
              },
              {
                id: "Matikan Gi0/0/0 di R1. Default route harus berpindah ke ISP2.",
                en: "Shut down Gi0/0/0 on R1. The default route should move to ISP2.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Tiga hal apa yang harus sama agar dua switch berada di region MST yang sama?",
                en: "Which three items must match for two switches to be in the same MST region?",
              },
              options: [
                { id: "Nama, priority, hello timer", en: "Name, priority, hello timer" },
                { id: "Priority, MAC address, root ID", en: "Priority, MAC address, root ID" },
                { id: "Revision, domain VTP, native VLAN", en: "Revision, VTP domain, native VLAN" },
                { id: "Nama, revision, pemetaan VLAN ke instance", en: "Name, revision, VLAN-to-instance mapping" },
              ],
              answer: 3,
              why: {
                id: "Digest dari pemetaan VLAN dikirim di BPDU. Jika salah satu dari ketiganya berbeda, switch dianggap berada di region lain.",
                en: "A digest of the VLAN mapping travels in the BPDU. If any of the three differ, the switches treat each other as separate regions.",
              },
            },
            {
              q: {
                id: "Mekanisme apa yang membuat RSTP konvergen cepat pada link point-to-point?",
                en: "Which mechanism makes RSTP converge quickly on point-to-point links?",
              },
              options: [
                { id: "Timer listening dan learning", en: "Listening and learning timers" },
                { id: "Max age 20 detik", en: "A 20-second max age" },
                { id: "Proposal dan agreement", en: "Proposal and agreement" },
                { id: "Pemilihan DR dan BDR", en: "DR and BDR election" },
              ],
              answer: 2,
              why: {
                id: "Switch bernegosiasi langsung sehingga port bisa forwarding tanpa menunggu forward delay. Listening adalah state STP lama.",
                en: "Switches negotiate directly, so ports can forward without waiting for forward delay. Listening is a legacy STP state.",
              },
            },
            {
              q: {
                id: "Port distribution menerima BPDU yang lebih baik dari access switch, dan port masuk state root-inconsistent. Fitur apa yang aktif?",
                en: "A distribution port receives a superior BPDU from an access switch and enters root-inconsistent. Which feature is active?",
              },
              options: [
                { id: "Loop Guard", en: "Loop Guard" },
                { id: "BPDU Guard", en: "BPDU Guard" },
                { id: "UDLD", en: "UDLD" },
                { id: "Root Guard", en: "Root Guard" },
              ],
              answer: 3,
              why: {
                id: "Root Guard memblokir port selama BPDU superior datang dan pulih sendiri setelah berhenti. BPDU Guard akan membuatnya err-disabled.",
                en: "Root Guard blocks the port while superior BPDUs arrive and recovers on its own when they stop. BPDU Guard would make it err-disabled.",
              },
            },
            {
              q: {
                id: "FD saat ini ke sebuah jaringan adalah 3000. Tetangga mana yang memenuhi syarat feasible successor?",
                en: "The current FD to a network is 3000. Which neighbor qualifies as a feasible successor?",
              },
              options: [
                { id: "RD 2800, total metric 4500", en: "RD 2800, total metric 4500" },
                { id: "RD 3100, total metric 3300", en: "RD 3100, total metric 3300" },
                { id: "RD 3500, total metric 3600", en: "RD 3500, total metric 3600" },
                { id: "RD 3000, total metric 3200", en: "RD 3000, total metric 3200" },
              ],
              answer: 0,
              why: {
                id: "Feasibility condition mensyaratkan RD lebih kecil dari FD. RD 3000 tidak lebih kecil, sehingga gagal walaupun total metric-nya lebih baik.",
                en: "The feasibility condition requires an RD strictly lower than the FD. An RD of 3000 is not lower, so it fails despite its better total metric.",
              },
            },
            {
              q: {
                id: "Fitur EIGRP mana yang memungkinkan unequal-cost load balancing?",
                en: "Which EIGRP feature enables unequal-cost load balancing?",
              },
              options: [
                { id: "auto-summary", en: "auto-summary" },
                { id: "passive-interface", en: "passive-interface" },
                { id: "variance", en: "variance" },
                { id: "maximum-paths", en: "maximum-paths" },
              ],
              answer: 2,
              why: {
                id: "Variance mengizinkan jalur dengan metric sampai kelipatan tertentu dari FD, asalkan memenuhi feasibility condition.",
                en: "Variance permits paths with a metric up to a multiple of the FD, provided they meet the feasibility condition.",
              },
            },
            {
              q: {
                id: "Tipe LSA apa yang dibuat ABR untuk mengiklankan prefix area lain?",
                en: "Which LSA type does an ABR create to advertise prefixes from another area?",
              },
              options: [
                { id: "Type 3", en: "Type 3" },
                { id: "Type 5", en: "Type 5" },
                { id: "Type 1", en: "Type 1" },
                { id: "Type 2", en: "Type 2" },
              ],
              answer: 0,
              why: {
                id: "Type 3 (summary) dibuat ABR. Type 1 berasal dari setiap router, Type 2 dari DR, dan Type 5 dari ASBR.",
                en: "Type 3 (summary) is created by ABRs. Type 1 comes from every router, Type 2 from the DR, and Type 5 from an ASBR.",
              },
            },
            {
              q: {
                id: "Area harus menerima redistribusi lokal tetapi menolak LSA type 5 dari area lain. Jenis area apa yang cocok?",
                en: "An area must allow local redistribution but reject type 5 LSAs from elsewhere. Which area type fits?",
              },
              options: [
                { id: "Backbone", en: "Backbone" },
                { id: "NSSA", en: "NSSA" },
                { id: "Totally stubby", en: "Totally stubby" },
                { id: "Stub", en: "Stub" },
              ],
              answer: 1,
              why: {
                id: "NSSA membawa rute eksternal lokal sebagai type 7, yang diubah ABR menjadi type 5. Stub tidak mengizinkan ASBR sama sekali.",
                en: "An NSSA carries local external routes as type 7, which the ABR converts to type 5. A stub area does not allow an ASBR at all.",
              },
            },
            {
              q: {
                id: "Di mana inter-area summarization OSPF dikonfigurasi?",
                en: "Where is OSPF inter-area summarization configured?",
              },
              options: [
                { id: "Di DR dengan summary-address", en: "On the DR with summary-address" },
                { id: "Di setiap router dengan ip summary-address", en: "On any router with ip summary-address" },
                { id: "Di ABR dengan area range", en: "On the ABR with area range" },
                { id: "Di router internal dengan area stub", en: "On internal routers with area stub" },
              ],
              answer: 2,
              why: {
                id: "Semua router dalam satu area harus memiliki LSDB yang sama, jadi peringkasan hanya mungkin di batas area.",
                en: "All routers in an area must share the same LSDB, so summarization is only possible at area borders.",
              },
            },
            {
              q: {
                id: "Alamat next hop apa yang dipakai OSPFv3 untuk rute IPv6?",
                en: "Which next-hop address does OSPFv3 use for IPv6 routes?",
              },
              options: [
                { id: "Global unicast tetangga", en: "The neighbor's global unicast address" },
                { id: "Link-local tetangga", en: "The neighbor's link-local address" },
                { id: "Router ID tetangga", en: "The neighbor's router ID" },
                { id: "ff02::5", en: "ff02::5" },
              ],
              answer: 1,
              why: {
                id: "OSPFv3 membentuk adjacency dan next hop dari alamat link-local. ff02::5 adalah tujuan hello, bukan next hop.",
                en: "OSPFv3 builds adjacencies and next hops from link-local addresses. ff02::5 is the hello destination, not a next hop.",
              },
            },
            {
              q: {
                id: "OSPFv3 di router yang hanya memiliki alamat IPv6 gagal berjalan. Apa yang kemungkinan kurang?",
                en: "OSPFv3 will not start on a router that has only IPv6 addresses. What is probably missing?",
              },
              options: [
                { id: "Perintah network dengan wildcard", en: "A network command with a wildcard" },
                { id: "Default gateway IPv4", en: "An IPv4 default gateway" },
                { id: "Area 0 yang memakai autentikasi", en: "An area 0 that uses authentication" },
                { id: "Router ID 32-bit yang dikonfigurasi manual", en: "A manually configured 32-bit router ID" },
              ],
              answer: 3,
              why: {
                id: "OSPFv3 tetap memakai router ID berformat IPv4. Tanpa alamat IPv4 di router, nilainya harus diisi manual.",
                en: "OSPFv3 still uses an IPv4-formatted router ID. With no IPv4 address on the router, it must be set manually.",
              },
            },
            {
              q: {
                id: "Atribut BGP mana yang diperiksa paling awal oleh router Cisco?",
                en: "Which BGP attribute does a Cisco router check first?",
              },
              options: [
                { id: "AS path", en: "AS path" },
                { id: "Weight", en: "Weight" },
                { id: "MED", en: "MED" },
                { id: "Local preference", en: "Local preference" },
              ],
              answer: 1,
              why: {
                id: "Weight adalah atribut khusus Cisco yang hanya berlaku di router lokal, dan diperiksa sebelum local preference.",
                en: "Weight is a Cisco-specific attribute, local to the router, and is checked before local preference.",
              },
            },
            {
              q: {
                id: "Perusahaan ingin semua trafik keluar melalui ISP1. Atribut mana yang paling tepat diubah di seluruh AS?",
                en: "A company wants all outbound traffic to use ISP1. Which attribute is best to change across the AS?",
              },
              options: [
                { id: "Tambahkan AS path prepend ke ISP1", en: "Add AS path prepending toward ISP1" },
                { id: "Naikkan MED ke ISP1", en: "Raise MED toward ISP1" },
                { id: "Naikkan local preference untuk rute dari ISP1", en: "Raise local preference on routes from ISP1" },
                { id: "Turunkan weight di router ISP1", en: "Lower the weight on ISP1's router" },
              ],
              answer: 2,
              why: {
                id: "Local preference dibagikan ke semua router iBGP dan menentukan jalur keluar. Prepend dan MED memengaruhi trafik masuk.",
                en: "Local preference is shared with all iBGP routers and sets the exit path. Prepending and MED influence inbound traffic.",
              },
            },
            {
              q: {
                id: "Kedua ISP menawarkan rute yang sama dengan weight dan local preference sama. Apa pembeda berikutnya setelah rute lokal?",
                en: "Two ISPs offer the same route with equal weight and local preference. After local origination, what decides next?",
              },
              options: [
                { id: "Bandwidth tertinggi", en: "Highest bandwidth" },
                { id: "Router ID terendah", en: "Lowest router ID" },
                { id: "MED terendah", en: "Lowest MED" },
                { id: "AS path terpendek", en: "Shortest AS path" },
              ],
              answer: 3,
              why: {
                id: "AS path diperiksa sebelum origin dan MED. BGP tidak mempertimbangkan bandwidth secara default.",
                en: "AS path is checked before origin and MED. BGP does not consider bandwidth by default.",
              },
            },
            {
              q: {
                id: "show ip bgp summary menampilkan state Active selama beberapa menit. Apa artinya?",
                en: "show ip bgp summary shows the Active state for several minutes. What does it mean?",
              },
              options: [
                { id: "Router sedang menghitung best path", en: "The router is computing the best path" },
                {
                  id: "Router mencoba membuka TCP 179 tetapi belum berhasil",
                  en: "The router is trying to open TCP 179 without success",
                },
                { id: "Sesi sudah aktif dan bertukar rute", en: "The session is up and exchanging routes" },
                { id: "Tetangga menolak semua prefix", en: "The neighbor rejects all prefixes" },
              ],
              answer: 1,
              why: {
                id: "Penyebab umum adalah IP tetangga yang salah, ACL yang memblokir TCP 179, atau tidak ada rute ke tetangga. Sesi sehat menampilkan angka prefix.",
                en: "Common causes are a wrong neighbor IP, an ACL blocking TCP 179, or no route to the neighbor. A healthy session shows a prefix count.",
              },
            },
            {
              q: {
                id: "eBGP dibentuk antar loopback yang terpisah satu hop. Perintah tambahan apa yang dibutuhkan selain update-source?",
                en: "eBGP is formed between loopbacks one hop apart. Besides update-source, which command is needed?",
              },
              options: [
                { id: "neighbor ebgp-multihop 2", en: "neighbor ebgp-multihop 2" },
                { id: "neighbor route-reflector-client", en: "neighbor route-reflector-client" },
                { id: "neighbor next-hop-self", en: "neighbor next-hop-self" },
                { id: "neighbor send-community", en: "neighbor send-community" },
              ],
              answer: 0,
              why: {
                id: "TTL default eBGP adalah 1, dan loopback dihitung sebagai hop tambahan. Router juga butuh rute ke loopback tetangga.",
                en: "The default eBGP TTL is 1, and a loopback counts as an extra hop. The routers also need routes to each other's loopbacks.",
              },
            },
            {
              q: {
                id: "Di mana ip policy route-map dipasang untuk PBR trafik yang melintasi router?",
                en: "Where is ip policy route-map applied for PBR of transit traffic?",
              },
              options: [
                { id: "Di interface tempat paket masuk", en: "On the interface where packets enter" },
                { id: "Di interface tempat paket keluar", en: "On the interface where packets leave" },
                { id: "Di proses routing OSPF", en: "Under the OSPF process" },
                { id: "Di default route", en: "On the default route" },
              ],
              answer: 0,
              why: {
                id: "PBR dievaluasi saat paket diterima. Untuk paket yang dibuat router sendiri, pakai ip local policy route-map.",
                en: "PBR is evaluated as packets arrive. For packets generated by the router itself, use ip local policy route-map.",
              },
            },
            {
              q: {
                id: "Paket masuk ke interface dengan PBR tetapi tidak cocok dengan route-map mana pun. Apa yang terjadi?",
                en: "A packet enters an interface with PBR but matches nothing in the route-map. What happens?",
              },
              options: [
                { id: "Dikirim ke Null0", en: "It is sent to Null0" },
                { id: "Langsung dibuang", en: "It is dropped at once" },
                { id: "Dikirim kembali ke pengirim", en: "It is returned to the sender" },
                { id: "Diteruskan memakai routing table biasa", en: "It is forwarded by the normal routing table" },
              ],
              answer: 3,
              why: {
                id: "Berbeda dengan ACL filter, implicit deny pada route-map PBR berarti \"jangan terapkan kebijakan\", bukan \"buang paket\".",
                en: "Unlike a filtering ACL, the implicit deny in a PBR route-map means \"do not apply policy\", not \"drop the packet\".",
              },
            },
            {
              q: {
                id: "Interface hanya punya link fiber satu arah yang masih \"up\". Fitur apa yang dirancang untuk mendeteksinya?",
                en: "A fiber link passes traffic one way only yet stays \"up\". Which feature is designed to detect this?",
              },
              options: [
                { id: "UDLD", en: "UDLD" },
                { id: "LLDP-MED", en: "LLDP-MED" },
                { id: "DTP", en: "DTP" },
                { id: "PortFast", en: "PortFast" },
              ],
              answer: 0,
              why: {
                id: "UDLD bertukar pesan berisi ID perangkat dan port. Pada mode aggressive, port dibuat err-disabled jika balasan hilang.",
                en: "UDLD exchanges messages with device and port IDs. In aggressive mode, the port goes err-disabled when replies stop.",
              },
            },
            {
              q: {
                id: "Dua router OSPF di area 1 memiliki hello interval 10 dan 30. Apa akibatnya?",
                en: "Two OSPF routers in area 1 have hello intervals of 10 and 30. What is the result?",
              },
              options: [
                { id: "Terbentuk tetapi tanpa DR", en: "They form a neighborship without a DR" },
                { id: "Neighbor tidak terbentuk", en: "No neighborship forms" },
                { id: "Neighbor terbentuk dengan timer terkecil", en: "They become neighbors using the lower timer" },
                { id: "Macet di EXSTART", en: "They get stuck in EXSTART" },
              ],
              answer: 1,
              why: {
                id: "Hello dan dead interval diperiksa di setiap paket hello dan harus sama. EXSTART terkait dengan MTU.",
                en: "Hello and dead intervals are checked in every hello and must match. EXSTART relates to MTU.",
              },
            },
            {
              q: {
                id: "Rute OSPF mana yang dipilih lebih dulu untuk prefix yang sama?",
                en: "For the same prefix, which OSPF route type is preferred first?",
              },
              options: [
                { id: "External type 2 (O E2)", en: "External type 2 (O E2)" },
                { id: "Inter-area (O IA)", en: "Inter-area (O IA)" },
                { id: "Intra-area (O)", en: "Intra-area (O)" },
                { id: "External type 1 (O E1)", en: "External type 1 (O E1)" },
              ],
              answer: 2,
              why: {
                id: "Urutannya O, O IA, O E1 (atau N1), lalu O E2 (atau N2), tanpa melihat cost di antara jenis yang berbeda.",
                en: "The order is O, O IA, O E1 (or N1), then O E2 (or N2), regardless of cost between different types.",
              },
            },
          ],
        },
        {
          id: "ccnp-4",
          title: { id: "IP Services dan Multicast", en: "IP Services and Multicast" },
          summary: {
            id: "Sinkronisasi waktu, translasi alamat, gateway redundan, dan cara multicast mengirim satu aliran ke banyak penerima.",
            en: "Time synchronization, address translation, redundant gateways, and how multicast sends one stream to many receivers.",
          },
          sections: [
            {
              title: { id: "NTP dan PTP", en: "NTP and PTP" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "NTP dibandingkan PTP", en: "NTP compared with PTP" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "NTP", en: "NTP" },
                    { id: "PTP", en: "PTP" },
                  ],
                  rows: [
                    [
                      { id: "Standar", en: "Standard" },
                      { id: "RFC 5905", en: "RFC 5905" },
                      { id: "IEEE 1588", en: "IEEE 1588" },
                    ],
                    [
                      { id: "Ketelitian", en: "Accuracy" },
                      { id: "Milidetik", en: "Milliseconds" },
                      { id: "Mikrodetik sampai nanodetik", en: "Microseconds to nanoseconds" },
                    ],
                    [
                      { id: "Transport", en: "Transport" },
                      { id: "UDP 123", en: "UDP 123" },
                      { id: "UDP 319 dan 320, atau Ethernet", en: "UDP 319 and 320, or Ethernet" },
                    ],
                    [
                      { id: "Pemakaian", en: "Use" },
                      { id: "Log, sertifikat, manajemen", en: "Logs, certificates, management" },
                      { id: "Audio/video, keuangan, industri, telekomunikasi", en: "Audio/video, finance, industrial, telecom" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "PTP memilih sumber waktu dengan **Best Master Clock Algorithm (BMCA)**. **Boundary clock** menjadi slave di satu port dan master di port lain, sedangkan **transparent clock** mengoreksi waktu tinggal paket di dalam switch. Di NTP, stratum 1 terhubung langsung ke sumber acuan, dan stratum 16 berarti tidak sinkron.",
                    en: "PTP elects its time source with the **Best Master Clock Algorithm (BMCA)**. A **boundary clock** is a slave on one port and a master on others, while a **transparent clock** corrects for the time a packet spends inside the switch. In NTP, stratum 1 connects directly to a reference source, and stratum 16 means unsynchronized.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "NTP dengan autentikasi", en: "NTP with authentication" },
                  code: [
                    "R1(config)# ntp authenticate",
                    "R1(config)# ntp authentication-key 1 md5 WaktuLab",
                    "R1(config)# ntp trusted-key 1",
                    "R1(config)# ntp server 10.10.1.123 key 1 prefer",
                    "R1(config)# ntp source Loopback0",
                  ].join('\n'),
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "PTP boundary clock di switch Catalyst", en: "A PTP boundary clock on a Catalyst switch" },
                  code: [
                    "SW1(config)# ptp mode boundary delay-req",
                    "SW1(config)# ptp transport ipv4 udp",
                    "SW1(config)# ptp domain 0",
                    "SW1(config)# ptp priority1 100",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Pada PTP, nilai **priority1** yang lebih kecil lebih disukai saat memilih grandmaster. Dukungan mode dan perintah PTP berbeda di setiap model Catalyst dan lisensinya, jadi cek dokumentasi switch Anda.",
                    en: "In PTP, a lower **priority1** is preferred when electing the grandmaster. PTP modes and commands differ by Catalyst model and license, so check your switch's documentation.",
                  },
                },
              ],
            },
            {
              title: { id: "NAT dan PAT", en: "NAT and PAT" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "NAT inside source memproses paket keluar setelah routing, dan paket masuk sebelum routing. Karena itu ACL inbound di interface outside melihat alamat **inside global**. Untuk mempublikasikan server, pakai **static PAT** (port forwarding).",
                    en: "Inside source NAT processes outbound packets after routing and inbound packets before routing. An inbound ACL on the outside interface therefore sees the **inside global** address. To publish a server, use **static PAT** (port forwarding).",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Pool NAT dengan overload dan port forwarding", en: "A NAT pool with overload, and port forwarding" },
                  code: [
                    "R1(config)# ip nat pool PUBLIC 203.0.113.10 203.0.113.14 prefix-length 28",
                    "R1(config)# ip access-list standard INSIDE-NETS",
                    "R1(config-std-nacl)# permit 10.10.0.0 0.0.255.255",
                    "R1(config)# ip nat inside source list INSIDE-NETS pool PUBLIC overload",
                    "R1(config)# ip nat inside source static tcp 10.10.20.80 443 203.0.113.9 443",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "HSRP dan VRRP", en: "HSRP and VRRP" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Rincian HSRP dan VRRP", en: "HSRP and VRRP details" },
                  head: [
                    { id: "Sifat", en: "Property" },
                    { id: "HSRPv1", en: "HSRPv1" },
                    { id: "HSRPv2", en: "HSRPv2" },
                    { id: "VRRPv3", en: "VRRPv3" },
                  ],
                  rows: [
                    [
                      { id: "Grup", en: "Groups" },
                      { id: "0-255", en: "0-255" },
                      { id: "0-4095", en: "0-4095" },
                      { id: "1-255", en: "1-255" },
                    ],
                    [
                      { id: "Multicast", en: "Multicast" },
                      { id: "224.0.0.2", en: "224.0.0.2" },
                      { id: "224.0.0.102", en: "224.0.0.102" },
                      { id: "224.0.0.18", en: "224.0.0.18" },
                    ],
                    [
                      { id: "Virtual MAC", en: "Virtual MAC" },
                      { id: "0000.0c07.acXX", en: "0000.0c07.acXX" },
                      { id: "0000.0c9f.fXXX", en: "0000.0c9f.fXXX" },
                      { id: "0000.5e00.01XX (IPv4)", en: "0000.5e00.01XX (IPv4)" },
                    ],
                    [
                      { id: "IPv6", en: "IPv6" },
                      { id: "Tidak", en: "No" },
                      { id: "Ya", en: "Yes" },
                      { id: "Ya", en: "Yes" },
                    ],
                    [
                      { id: "Preempt default", en: "Preempt default" },
                      { id: "Nonaktif", en: "Off" },
                      { id: "Nonaktif", en: "Off" },
                      { id: "Aktif", en: "On" },
                    ],
                    [
                      { id: "Hello default", en: "Hello default" },
                      { id: "3 detik", en: "3 s" },
                      { id: "3 detik", en: "3 s" },
                      { id: "1 detik", en: "1 s" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**Object tracking** menurunkan priority saat uplink atau rute hilang. Nilai pengurangannya harus cukup besar agar priority jatuh di bawah router standby, dan router standby harus memakai `preempt`.",
                    en: "**Object tracking** lowers the priority when an uplink or route is lost. The decrement must be large enough to fall below the standby router's priority, and the standby must use `preempt`.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "HSRPv2 dengan IP SLA tracking", en: "HSRPv2 with IP SLA tracking" },
                  code: [
                    "R1(config)# ip sla 1",
                    "R1(config-ip-sla)# icmp-echo 203.0.113.1 source-interface GigabitEthernet0/0/0",
                    "R1(config-ip-sla-echo)# frequency 5",
                    "R1(config)# ip sla schedule 1 life forever start-time now",
                    "R1(config)# track 10 ip sla 1 reachability",
                    "R1(config)# interface GigabitEthernet0/0/1",
                    "R1(config-if)# standby version 2",
                    "R1(config-if)# standby 10 ip 10.10.10.1",
                    "R1(config-if)# standby 10 priority 110",
                    "R1(config-if)# standby 10 preempt",
                    "R1(config-if)# standby 10 track 10 decrement 20",
                  ].join('\n'),
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "VRRPv3 dengan object tracking", en: "VRRPv3 with object tracking" },
                  code: [
                    "R1(config)# fhrp version vrrp v3",
                    "R1(config)# interface GigabitEthernet0/0/1",
                    "R1(config-if)# vrrp 10 address-family ipv4",
                    "R1(config-if-vrrp)# address 10.10.10.1 primary",
                    "R1(config-if-vrrp)# priority 110",
                    "R1(config-if-vrrp)# track 10 decrement 20",
                    "R1(config-if-vrrp)# timers advertise 1000",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Di VRRPv3, timer ditulis dalam **milidetik** dan preempt sudah aktif tanpa perintah tambahan. Setelah `fhrp version vrrp v3` dipasang, VRRPv2 tidak bisa dipakai di router itu. VRRP adalah standar terbuka, jadi pilih VRRP jika gateway-nya berasal dari vendor yang berbeda.",
                    en: "In VRRPv3, timers are in **milliseconds** and preemption is on without an extra command. Once `fhrp version vrrp v3` is set, VRRPv2 is not available on that router. VRRP is an open standard, so choose it when the gateways come from different vendors.",
                  },
                },
              ],
            },
            {
              title: { id: "Multicast: RPF, IGMP, dan PIM", en: "Multicast: RPF, IGMP, and PIM" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Multicast mengirim satu salinan ke alamat grup (224.0.0.0/4), dan router menggandakannya hanya ke cabang yang punya penerima. **IGMP** berjalan antara host dan router; **PIM** membangun pohon antar router.",
                    en: "Multicast sends one copy to a group address (224.0.0.0/4), and routers replicate it only toward branches with receivers. **IGMP** runs between hosts and routers; **PIM** builds the tree between routers.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "**RPF check** mencegah loop: paket multicast diterima hanya jika masuk lewat interface yang akan dipakai router untuk mencapai **sumber** (atau RP) secara unicast. Paket dari interface lain dibuang.",
                    en: "The **RPF check** prevents loops: a multicast packet is accepted only if it arrives on the interface the router would use to reach the **source** (or RP) by unicast. Packets on other interfaces are dropped.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Versi IGMP", en: "IGMP versions" },
                  head: [
                    { id: "Versi", en: "Version" },
                    { id: "Kemampuan", en: "Capability" },
                  ],
                  rows: [
                    [
                      { id: "IGMPv1", en: "IGMPv1" },
                      { id: "Join saja, keluar lewat timeout", en: "Join only, leaves by timeout" },
                    ],
                    [
                      { id: "IGMPv2", en: "IGMPv2" },
                      { id: "Leave message dan pemilihan querier", en: "Leave messages and querier election" },
                    ],
                    [
                      { id: "IGMPv3", en: "IGMPv3" },
                      { id: "Memilih sumber, wajib untuk SSM", en: "Source filtering, required for SSM" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Dalam **PIM Sparse Mode**, penerima bergabung ke **shared tree (*,G)** menuju **Rendezvous Point (RP)**. Router di sisi sumber mengirim **PIM Register** ke RP. Setelah paket pertama tiba, router penerima biasanya pindah ke **shortest-path tree (S,G)** langsung ke sumber.",
                    en: "In **PIM Sparse Mode**, receivers join the **shared tree (*,G)** toward the **Rendezvous Point (RP)**. The source-side router sends **PIM Register** messages to the RP. After the first packet arrives, the receiver's router usually moves to the **shortest-path tree (S,G)** straight to the source.",
                  },
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "**SSM** (232.0.0.0/8) tidak membutuhkan RP karena host sudah menyebutkan sumber lewat IGMPv3.",
                      en: "**SSM** (232.0.0.0/8) needs no RP because the host names the source through IGMPv3.",
                    },
                    {
                      id: "**BSR** dan **Auto-RP** membagikan informasi RP secara dinamis.",
                      en: "**BSR** and **Auto-RP** distribute RP information dynamically.",
                    },
                    {
                      id: "**MSDP** (TCP 639) berbagi sumber aktif antar RP, termasuk untuk **Anycast RP**.",
                      en: "**MSDP** (TCP 639) shares active sources between RPs, including for **Anycast RP**.",
                    },
                    {
                      id: "**Bidirectional PIM** hanya memakai (*,G) dan cocok untuk aplikasi banyak-ke-banyak.",
                      en: "**Bidirectional PIM** uses only (*,G) and suits many-to-many applications.",
                    },
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "PIM-SM, RP statis, dan SSM", en: "PIM-SM, a static RP, and SSM" },
                  code: [
                    "R1(config)# ip multicast-routing distributed",
                    "R1(config)# ip pim rp-address 10.255.255.1",
                    "R1(config)# ip pim ssm default",
                    "R1(config)# interface GigabitEthernet0/0/1",
                    "R1(config-if)# ip pim sparse-mode",
                    "R1(config-if)# ip igmp version 3",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "**Anycast RP** membuat dua RP memakai alamat yang sama di Loopback1, sehingga setiap router memakai RP terdekat. MSDP menyamakan daftar sumber di antara keduanya lewat Loopback0 yang unik.",
                    en: "**Anycast RP** gives two RPs the same address on Loopback1, so each router uses the nearest one. MSDP keeps their source lists in sync through the unique Loopback0.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "RP1: Anycast RP dengan MSDP", en: "RP1: Anycast RP with MSDP" },
                  code: [
                    "RP1(config)# interface Loopback0",
                    "RP1(config-if)# ip address 10.255.255.11 255.255.255.255",
                    "RP1(config)# interface Loopback1",
                    "RP1(config-if)# description Anycast RP, same address on RP2",
                    "RP1(config-if)# ip address 10.255.255.1 255.255.255.255",
                    "RP1(config-if)# ip pim sparse-mode",
                    "!",
                    "RP1(config)# ip pim rp-address 10.255.255.1",
                    "RP1(config)# ip msdp peer 10.255.255.12 connect-source Loopback0",
                    "RP1(config)# ip msdp originator-id Loopback0",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "`originator-id` wajib memakai loopback yang unik. Jika kedua RP mengirim alamat RP yang sama, pesan **Source-Active (SA)** ditolak oleh lawannya.",
                    en: "`originator-id` must use the unique loopback. If both RPs send the same RP address, each rejects the other's **Source-Active (SA)** messages.",
                  },
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show ntp associations",
              note: { id: "Tanda * menandai server yang dipakai saat ini.", en: "An * marks the server currently in use." },
            },
            {
              cmd: "show ip nat statistics",
              note: {
                id: "Interface inside dan outside, jumlah translasi, dan pemakaian pool.",
                en: "Inside and outside interfaces, translation counts, and pool usage.",
              },
            },
            {
              cmd: "show standby",
              note: {
                id: "State, virtual MAC, tracking, dan alasan perubahan terakhir.",
                en: "State, virtual MAC, tracking, and the last state change.",
              },
            },
            {
              cmd: "show ip mroute",
              note: {
                id: "Entri (*,G) dan (S,G), incoming interface, dan outgoing interface list.",
                en: "(*,G) and (S,G) entries, incoming interface, and outgoing interface list.",
              },
            },
            {
              cmd: "show ip rpf 10.1.1.10",
              note: {
                id: "Interface RPF menuju sumber. Bandingkan dengan interface tempat trafik datang.",
                en: "The RPF interface toward the source. Compare it with where traffic arrives.",
              },
            },
            {
              cmd: "show ip igmp groups",
              note: { id: "Grup yang diminta host di setiap interface.", en: "Groups requested by hosts on each interface." },
            },
            {
              cmd: "show ip pim rp mapping",
              note: { id: "RP yang dikenal untuk setiap rentang grup.", en: "The RP known for each group range." },
            },
            {
              cmd: "show ptp brief",
              note: {
                id: "Domain dan state PTP setiap port: MASTER, SLAVE, atau PASSIVE.",
                en: "PTP domain and state per port: MASTER, SLAVE, or PASSIVE.",
              },
            },
            {
              cmd: "show ptp clock",
              note: {
                id: "Mode clock, identity, domain, dan jumlah port PTP.",
                en: "Clock mode, identity, domain, and number of PTP ports.",
              },
            },
            {
              cmd: "show vrrp",
              note: {
                id: "State MASTER atau BACKUP, priority, virtual MAC, dan tracking.",
                en: "MASTER or BACKUP state, priority, virtual MAC, and tracking.",
              },
            },
            {
              cmd: "show ip msdp summary",
              note: {
                id: "Status sesi MSDP (Up) dan jumlah pesan SA dari setiap peer.",
                en: "MSDP session state (Up) and the SA count from each peer.",
              },
            },
            {
              cmd: "show ip msdp sa-cache",
              note: { id: "Sumber dan grup yang dipelajari dari RP lain.", en: "Sources and groups learned from other RPs." },
            },
          ],
          takeaways: [
            {
              id: "PTP untuk ketelitian di bawah mikrodetik, NTP untuk kebutuhan umum.",
              en: "PTP for sub-microsecond accuracy, NTP for general needs.",
            },
            {
              id: "Decrement tracking harus menurunkan priority di bawah standby, dan standby harus preempt.",
              en: "The tracking decrement must drop priority below the standby, and the standby must preempt.",
            },
            {
              id: "RPF memeriksa arah ke sumber, bukan ke tujuan.",
              en: "RPF checks the path back to the source, not to the destination.",
            },
            {
              id: "PIM-SM butuh RP; SSM tidak butuh RP tetapi butuh IGMPv3.",
              en: "PIM-SM needs an RP; SSM needs none but requires IGMPv3.",
            },
            {
              id: "MSDP menghubungkan RP agar mereka tahu sumber aktif satu sama lain.",
              en: "MSDP connects RPs so that they know each other's active sources.",
            },
          ],
          lab: {
            title: { id: "PIM Sparse Mode dengan RP statis", en: "PIM Sparse Mode with a static RP" },
            goal: {
              id: "SRC mengirim ke grup 239.1.1.1. RCV bergabung lewat IGMP, sehingga shared tree terbentuk menuju RP di R2. Setelah paket pertama tiba, R3 pindah ke jalur langsung R1 ke R3.",
              en: "SRC sends to group 239.1.1.1. RCV joins through IGMP, which builds a shared tree toward the RP on R2. After the first packet, R3 moves to the direct R1 to R3 path.",
            },
            topology: {
              height: 350,
              nodes: [
                {
                  name: "SRC",
                  type: "server",
                  x: 75,
                  y: 265,
                  notes: ["10.1.1.10"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 245,
                  y: 265,
                  notes: ["Lo0: 10.255.255.1"],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 400,
                  y: 65,
                  notes: ["RP: 10.255.255.2"],
                },
                {
                  name: "R3",
                  type: "router",
                  x: 555,
                  y: 265,
                  notes: ["Lo0: 10.255.255.3"],
                },
                {
                  name: "RCV",
                  type: "pc",
                  x: 725,
                  y: 265,
                  notes: ["10.3.3.10"],
                },
              ],
              links: [
                {
                  a: "SRC",
                  b: "R1",
                },
                {
                  a: "R1",
                  b: "R2",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "10.0.12.0/30",
                },
                {
                  a: "R2",
                  b: "R3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                  net: "10.0.23.0/30",
                },
                {
                  a: "R1",
                  b: "R3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/1",
                  net: "10.0.13.0/30",
                },
                {
                  a: "R3",
                  b: "RCV",
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "ip multicast-routing distributed",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.255.1 255.255.255.255",
                  " ip pim sparse-mode",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R2",
                  " ip address 10.0.12.1 255.255.255.252",
                  " ip pim sparse-mode",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3",
                  " ip address 10.0.13.1 255.255.255.252",
                  " ip pim sparse-mode",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description Source LAN",
                  " ip address 10.1.1.1 255.255.255.0",
                  " ip pim sparse-mode",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.255.1",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  "!",
                  "ip pim rp-address 10.255.255.2",
                ].join('\n'),
              },
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "ip multicast-routing distributed",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.255.2 255.255.255.255",
                  " ip pim sparse-mode",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 10.0.12.2 255.255.255.252",
                  " ip pim sparse-mode",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3",
                  " ip address 10.0.23.1 255.255.255.252",
                  " ip pim sparse-mode",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.255.2",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  "!",
                  "ip pim rp-address 10.255.255.2",
                ].join('\n'),
              },
              {
                device: "R3",
                code: [
                  "hostname R3",
                  "!",
                  "ip multicast-routing distributed",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.255.3 255.255.255.255",
                  " ip pim sparse-mode",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R2",
                  " ip address 10.0.23.2 255.255.255.252",
                  " ip pim sparse-mode",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R1",
                  " ip address 10.0.13.2 255.255.255.252",
                  " ip pim sparse-mode",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description Receiver LAN",
                  " ip address 10.3.3.1 255.255.255.0",
                  " ip pim sparse-mode",
                  " ip igmp version 3",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.255.3",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  "!",
                  "ip pim rp-address 10.255.255.2",
                ].join('\n'),
              },
              {
                device: "RCV",
                title: { id: "Router yang berperan sebagai penerima", en: "A router acting as the receiver" },
                code: [
                  "hostname RCV",
                  "no ip routing",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " ip address 10.3.3.10 255.255.255.0",
                  " ip igmp join-group 239.1.1.1",
                  " no shutdown",
                  "!",
                  "ip default-gateway 10.3.3.1",
                ].join('\n'),
              },
              {
                device: "SRC",
                title: { id: "Router yang berperan sebagai sumber", en: "A router acting as the source" },
                code: [
                  "hostname SRC",
                  "no ip routing",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " ip address 10.1.1.10 255.255.255.0",
                  " no shutdown",
                  "!",
                  "ip default-gateway 10.1.1.1",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "Dari SRC, `ping 239.1.1.1 repeat 100` harus dijawab oleh 10.3.3.10.",
                en: "From SRC, `ping 239.1.1.1 repeat 100` should be answered by 10.3.3.10.",
              },
              {
                id: "`show ip mroute 239.1.1.1` di R3 menampilkan (*, G) dengan incoming interface ke R2 dan (S, G) dengan incoming interface ke R1.",
                en: "`show ip mroute 239.1.1.1` on R3 shows (*, G) with its incoming interface toward R2 and (S, G) with its incoming interface toward R1.",
              },
              {
                id: "Tambahkan `ip pim spt-threshold infinity` di R3 lalu ulangi. Trafik tetap lewat RP.",
                en: "Add `ip pim spt-threshold infinity` on R3 and repeat. Traffic stays on the path through the RP.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Industri siaran membutuhkan sinkronisasi waktu di bawah mikrodetik. Protokol apa yang tepat?",
                en: "A broadcast facility needs sub-microsecond time synchronization. Which protocol fits?",
              },
              options: [
                { id: "PTP", en: "PTP" },
                { id: "SNMP", en: "SNMP" },
                { id: "NTP", en: "NTP" },
                { id: "SNTP", en: "SNTP" },
              ],
              answer: 0,
              why: {
                id: "PTP (IEEE 1588) dengan dukungan hardware mencapai ketelitian mikrodetik sampai nanodetik. NTP umumnya di kisaran milidetik.",
                en: "PTP (IEEE 1588) with hardware support reaches microsecond to nanosecond accuracy. NTP is typically in the millisecond range.",
              },
            },
            {
              q: { id: "Apa arti stratum 16 pada NTP?", en: "What does stratum 16 mean in NTP?" },
              options: [
                { id: "Terhubung langsung ke GPS", en: "Directly connected to GPS" },
                { id: "Jam tidak tersinkronisasi", en: "The clock is not synchronized" },
                { id: "Server cadangan ke-16", en: "The 16th backup server" },
                { id: "Jam paling akurat di jaringan", en: "The most accurate clock in the network" },
              ],
              answer: 1,
              why: {
                id: "Stratum yang sah adalah 1 sampai 15. Stratum 1 terhubung ke sumber acuan, dan 16 menandakan tidak sinkron.",
                en: "Valid strata are 1 to 15. Stratum 1 connects to a reference source, and 16 signals an unsynchronized clock.",
              },
            },
            {
              q: {
                id: "Perangkat PTP mana yang menjadi slave di satu port dan master di port lain?",
                en: "Which PTP device is a slave on one port and a master on others?",
              },
              options: [
                { id: "Ordinary clock", en: "Ordinary clock" },
                { id: "Boundary clock", en: "Boundary clock" },
                { id: "Grandmaster clock", en: "Grandmaster clock" },
                { id: "Transparent clock", en: "Transparent clock" },
              ],
              answer: 1,
              why: {
                id: "Boundary clock mengakhiri sesi PTP dan memulai yang baru, sehingga beban grandmaster berkurang. Transparent clock hanya mengoreksi residence time.",
                en: "A boundary clock terminates PTP and starts a new session, which offloads the grandmaster. A transparent clock only corrects residence time.",
              },
            },
            {
              q: {
                id: "Perintah mana yang mempublikasikan server HTTPS internal 10.10.20.80 lewat 203.0.113.9?",
                en: "Which command publishes internal HTTPS server 10.10.20.80 through 203.0.113.9?",
              },
              options: [
                {
                  id: "ip nat inside source list 443 interface 10.10.20.80 overload",
                  en: "ip nat inside source list 443 interface 10.10.20.80 overload",
                },
                {
                  id: "ip nat inside source static tcp 203.0.113.9 443 10.10.20.80 443",
                  en: "ip nat inside source static tcp 203.0.113.9 443 10.10.20.80 443",
                },
                {
                  id: "ip nat inside source static tcp 10.10.20.80 443 203.0.113.9 443",
                  en: "ip nat inside source static tcp 10.10.20.80 443 203.0.113.9 443",
                },
                {
                  id: "ip nat outside source static tcp 10.10.20.80 443 203.0.113.9 443",
                  en: "ip nat outside source static tcp 10.10.20.80 443 203.0.113.9 443",
                },
              ],
              answer: 2,
              why: {
                id: "Urutannya adalah inside local lalu inside global. Membalik kedua alamat membuat translasi salah arah.",
                en: "The order is inside local, then inside global. Reversing the two addresses translates in the wrong direction.",
              },
            },
            {
              q: {
                id: "Host tidak bisa keluar ke internet, dan show ip nat translations kosong. Apa yang paling mungkin salah?",
                en: "Hosts cannot reach the internet and show ip nat translations is empty. What is most likely wrong?",
              },
              options: [
                { id: "ACL NAT tidak mencakup subnet host", en: "The NAT ACL does not match the host subnet" },
                { id: "Pool publik sudah penuh", en: "The public pool is exhausted" },
                { id: "Server tujuan menolak koneksi", en: "The destination server refuses connections" },
                { id: "TTL pada paket terlalu tinggi", en: "The packet TTL is too high" },
              ],
              answer: 0,
              why: {
                id: "Tabel kosong berarti NAT tidak pernah terpicu: ACL salah, atau ip nat inside/outside belum terpasang. Pool penuh akan tetap menampilkan entri.",
                en: "An empty table means NAT never triggers: a wrong ACL, or missing ip nat inside/outside. An exhausted pool would still show entries.",
              },
            },
            {
              q: { id: "Virtual MAC mana yang milik HSRP versi 2?", en: "Which virtual MAC belongs to HSRP version 2?" },
              options: [
                { id: "0007.b400.0a01", en: "0007.b400.0a01" },
                { id: "0000.5e00.010a", en: "0000.5e00.010a" },
                { id: "0000.0c9f.f00a", en: "0000.0c9f.f00a" },
                { id: "0000.0c07.ac0a", en: "0000.0c07.ac0a" },
              ],
              answer: 2,
              why: {
                id: "HSRPv2 memakai 0000.0c9f.fXXX dengan XXX nomor grup. 0c07.ac adalah HSRPv1, 5e00.01 adalah VRRP, dan 0007.b4 adalah GLBP.",
                en: "HSRPv2 uses 0000.0c9f.fXXX, where XXX is the group. 0c07.ac is HSRPv1, 5e00.01 is VRRP, and 0007.b4 is GLBP.",
              },
            },
            {
              q: {
                id: "R1 (priority 110, track decrement 5) kehilangan uplink. R2 memiliki priority 100 dan preempt. Mengapa R2 tidak menjadi active?",
                en: "R1 (priority 110, track decrement 5) loses its uplink. R2 has priority 100 and preempt. Why does R2 not become active?",
              },
              options: [
                { id: "Tracking hanya berlaku pada VRRP", en: "Tracking works only with VRRP" },
                { id: "Priority R1 masih 105", en: "R1's priority is still 105" },
                { id: "Preempt harus dipasang di R1", en: "Preempt must be set on R1" },
                { id: "R2 membutuhkan HSRP versi 1", en: "R2 needs HSRP version 1" },
              ],
              answer: 1,
              why: {
                id: "110 dikurangi 5 masih lebih tinggi dari 100. Decrement harus lebih dari 10 agar R2 mengambil alih.",
                en: "110 minus 5 is still above 100. The decrement must be greater than 10 for R2 to take over.",
              },
            },
            {
              q: {
                id: "Perbedaan default apa yang benar antara VRRP dan HSRP?",
                en: "Which default behavior differs between VRRP and HSRP?",
              },
              options: [
                { id: "VRRP memakai hello 10 detik", en: "VRRP uses 10-second hellos" },
                { id: "HSRP adalah standar terbuka IETF", en: "HSRP is an open IETF standard" },
                { id: "VRRP tidak mendukung priority", en: "VRRP does not support priority" },
                { id: "Preemption aktif di VRRP dan nonaktif di HSRP", en: "Preemption is on in VRRP and off in HSRP" },
              ],
              answer: 3,
              why: {
                id: "VRRP adalah standar IETF dengan preempt aktif dan hello 1 detik. HSRP milik Cisco dengan hello 3 detik.",
                en: "VRRP is an IETF standard with preempt on and 1-second hellos. HSRP is Cisco's, with 3-second hellos.",
              },
            },
            {
              q: {
                id: "Paket multicast tiba di Gi0/1, tetapi rute unicast ke sumber lewat Gi0/2. Apa yang dilakukan router?",
                en: "A multicast packet arrives on Gi0/1, but the unicast route to the source uses Gi0/2. What does the router do?",
              },
              options: [
                { id: "Membuang paket karena RPF gagal", en: "Drops the packet because RPF fails" },
                { id: "Meneruskan ke semua interface", en: "Forwards it out all interfaces" },
                { id: "Mengubah rute unicast ke Gi0/1", en: "Changes the unicast route to Gi0/1" },
                { id: "Mengirimnya kembali lewat Gi0/2", en: "Sends it back out Gi0/2" },
              ],
              answer: 0,
              why: {
                id: "RPF check hanya menerima paket dari interface menuju sumber. Perbaiki routing atau pakai ip mroute untuk menetapkan jalur RPF.",
                en: "The RPF check accepts packets only from the interface toward the source. Fix the routing, or use ip mroute to set the RPF path.",
              },
            },
            {
              q: {
                id: "Protokol apa yang dipakai host untuk bergabung ke grup multicast IPv4?",
                en: "Which protocol does a host use to join an IPv4 multicast group?",
              },
              options: [
                { id: "IGMP", en: "IGMP" },
                { id: "PIM", en: "PIM" },
                { id: "MLD", en: "MLD" },
                { id: "MSDP", en: "MSDP" },
              ],
              answer: 0,
              why: {
                id: "IGMP berjalan antara host dan router first-hop. PIM antar router, MSDP antar RP, dan MLD adalah padanan IGMP untuk IPv6.",
                en: "IGMP runs between hosts and the first-hop router. PIM is between routers, MSDP between RPs, and MLD is the IPv6 equivalent of IGMP.",
              },
            },
            {
              q: {
                id: "Apa fungsi Rendezvous Point dalam PIM-SM?",
                en: "What is the role of the Rendezvous Point in PIM-SM?",
              },
              options: [
                { id: "Mengenkripsi aliran multicast", en: "Encrypts multicast streams" },
                { id: "Titik temu antara sumber dan penerima", en: "A meeting point for sources and receivers" },
                { id: "Mengubah multicast menjadi broadcast", en: "Converts multicast to broadcast" },
                { id: "Memilih querier IGMP di LAN", en: "Elects the IGMP querier on the LAN" },
              ],
              answer: 1,
              why: {
                id: "Penerima bergabung ke (*,G) menuju RP dan sumber didaftarkan ke RP lewat Register, sehingga keduanya saling menemukan.",
                en: "Receivers join (*,G) toward the RP and sources are registered with it, so the two find each other.",
              },
            },
            {
              q: {
                id: "Pesan apa yang dikirim router sisi sumber ke RP saat aliran baru dimulai?",
                en: "Which message does the source-side router send to the RP when a new stream starts?",
              },
              options: [
                { id: "MSDP SA", en: "MSDP SA" },
                { id: "PIM Join", en: "PIM Join" },
                { id: "PIM Register", en: "PIM Register" },
                { id: "IGMP Report", en: "IGMP Report" },
              ],
              answer: 2,
              why: {
                id: "First-hop router membungkus paket multicast di dalam Register unicast ke RP. RP lalu bergabung ke (S,G) dan mengirim Register-Stop.",
                en: "The first-hop router wraps multicast packets in unicast Registers to the RP. The RP then joins (S,G) and sends Register-Stop.",
              },
            },
            {
              q: { id: "Rentang alamat mana yang disediakan untuk SSM?", en: "Which address range is reserved for SSM?" },
              options: [
                { id: "233.0.0.0/8", en: "233.0.0.0/8" },
                { id: "224.0.0.0/24", en: "224.0.0.0/24" },
                { id: "239.0.0.0/8", en: "239.0.0.0/8" },
                { id: "232.0.0.0/8", en: "232.0.0.0/8" },
              ],
              answer: 3,
              why: {
                id: "232/8 untuk SSM. 224.0.0.0/24 untuk kontrol link-local, 239/8 untuk pemakaian internal, dan 233/8 untuk GLOP.",
                en: "232/8 is for SSM. 224.0.0.0/24 is link-local control, 239/8 is administratively scoped, and 233/8 is GLOP.",
              },
            },
            {
              q: { id: "Mengapa SSM tidak membutuhkan RP?", en: "Why does SSM not need an RP?" },
              options: [
                { id: "SSM hanya berjalan di satu LAN", en: "SSM runs only on a single LAN" },
                { id: "Penerima sudah menyebutkan alamat sumber", en: "Receivers already name the source address" },
                { id: "Trafik dikirim sebagai broadcast", en: "Traffic is sent as broadcast" },
                { id: "Semua router menjadi RP", en: "Every router acts as an RP" },
              ],
              answer: 1,
              why: {
                id: "Dengan IGMPv3, host meminta (S,G) tertentu sehingga router langsung membangun shortest-path tree ke sumber.",
                en: "With IGMPv3 the host requests a specific (S,G), so routers build a shortest-path tree straight to the source.",
              },
            },
            {
              q: {
                id: "Fitur utama apa yang ditambahkan IGMPv3 dibanding IGMPv2?",
                en: "What key feature does IGMPv3 add over IGMPv2?",
              },
              options: [
                { id: "Leave message", en: "Leave messages" },
                { id: "Pemilihan querier", en: "Querier election" },
                { id: "Dukungan untuk IPv6", en: "Support for IPv6" },
                { id: "Pemilihan sumber (source filtering)", en: "Source filtering" },
              ],
              answer: 3,
              why: {
                id: "Leave message dan pemilihan querier sudah ada di IGMPv2. IGMPv3 menambah daftar include dan exclude sumber.",
                en: "Leave messages and querier election already exist in IGMPv2. IGMPv3 adds include and exclude source lists.",
              },
            },
            {
              q: { id: "Protokol dan port apa yang dipakai MSDP?", en: "Which protocol and port does MSDP use?" },
              options: [
                { id: "TCP 179", en: "TCP 179" },
                { id: "UDP 1985", en: "UDP 1985" },
                { id: "UDP 639", en: "UDP 639" },
                { id: "TCP 639", en: "TCP 639" },
              ],
              answer: 3,
              why: {
                id: "MSDP membentuk sesi TCP 639 antar RP untuk bertukar pesan Source-Active. TCP 179 adalah BGP dan UDP 1985 adalah HSRP.",
                en: "MSDP forms TCP 639 sessions between RPs to exchange Source-Active messages. TCP 179 is BGP and UDP 1985 is HSRP.",
              },
            },
            {
              q: {
                id: "Entri (S,G) pada show ip mroute menandakan apa?",
                en: "What does an (S,G) entry in show ip mroute represent?",
              },
              options: [
                { id: "Grup tanpa penerima", en: "A group with no receivers" },
                { id: "Shared tree yang berakar di RP", en: "A shared tree rooted at the RP" },
                { id: "Sumber yang gagal RPF", en: "A source that failed RPF" },
                { id: "Pohon jalur terpendek dari satu sumber", en: "A shortest-path tree from one source" },
              ],
              answer: 3,
              why: {
                id: "(S,G) adalah source tree dengan akar di sumber. Shared tree yang berakar di RP ditulis (*,G).",
                en: "(S,G) is a source tree rooted at the source. The shared tree rooted at the RP is written (*,G).",
              },
            },
            {
              q: {
                id: "Beberapa RP memakai alamat IP yang sama untuk redundansi dan pembagian beban. Desain ini disebut apa?",
                en: "Several RPs share the same IP address for redundancy and load sharing. What is this design called?",
              },
              options: [
                { id: "Bootstrap router", en: "Bootstrap router" },
                { id: "Auto-RP", en: "Auto-RP" },
                { id: "Anycast RP", en: "Anycast RP" },
                { id: "Phantom RP", en: "Phantom RP" },
              ],
              answer: 2,
              why: {
                id: "Setiap sumber dan penerima memakai RP terdekat menurut routing unicast. MSDP membuat para RP mengetahui sumber satu sama lain.",
                en: "Each source and receiver uses the nearest RP by unicast routing. MSDP keeps the RPs aware of each other's sources.",
              },
            },
            {
              q: {
                id: "Switch Layer 2 membanjiri trafik multicast ke semua port VLAN. Fitur apa yang membatasinya?",
                en: "A Layer 2 switch floods multicast to every port in the VLAN. Which feature limits this?",
              },
              options: [
                { id: "IGMP snooping", en: "IGMP snooping" },
                { id: "PIM snooping dengan BGP", en: "PIM snooping with BGP" },
                { id: "DHCP snooping", en: "DHCP snooping" },
                { id: "Storm control level 100", en: "Storm control level 100" },
              ],
              answer: 0,
              why: {
                id: "IGMP snooping membaca report dan leave dari host, lalu mengirim grup hanya ke port yang memintanya. Fitur ini butuh querier di VLAN.",
                en: "IGMP snooping reads host reports and leaves, then sends the group only to requesting ports. It needs a querier in the VLAN.",
              },
            },
            {
              q: {
                id: "Dua router PIM ada di satu LAN. Router mana yang menjadi PIM DR secara default?",
                en: "Two PIM routers share one LAN. Which becomes the PIM DR by default?",
              },
              options: [
                { id: "Yang pertama kali menyala", en: "The first one to boot" },
                { id: "MAC terendah", en: "The lowest MAC address" },
                { id: "IP tertinggi", en: "The highest IP address" },
                { id: "IP terendah", en: "The lowest IP address" },
              ],
              answer: 2,
              why: {
                id: "Dengan DR priority sama (default 1), IP tertinggi menang. Sebaliknya, querier IGMP dipilih dari IP terendah.",
                en: "With equal DR priority (default 1), the highest IP wins. The IGMP querier, by contrast, is the lowest IP.",
              },
            },
          ],
        },
        {
          id: "ccnp-5",
          title: { id: "Network Assurance", en: "Network Assurance" },
          summary: {
            id: "Mengumpulkan bukti dari jaringan: debug, SNMP, syslog, NetFlow, mirroring, IP SLA, Catalyst Center, serta NETCONF dan RESTCONF.",
            en: "Collecting evidence from the network: debug, SNMP, syslog, NetFlow, mirroring, IP SLA, Catalyst Center, plus NETCONF and RESTCONF.",
          },
          sections: [
            {
              title: { id: "Memilih alat yang tepat", en: "Choosing the right tool" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Pertanyaan dan alat yang menjawabnya", en: "Questions and the tools that answer them" },
                  head: [
                    { id: "Pertanyaan", en: "Question" },
                    { id: "Alat", en: "Tool" },
                    { id: "Hasil", en: "Output" },
                  ],
                  rows: [
                    [
                      { id: "Siapa memakai bandwidth?", en: "Who is using the bandwidth?" },
                      { id: "Flexible NetFlow", en: "Flexible NetFlow" },
                      { id: "Ringkasan alur trafik", en: "Traffic flow summaries" },
                    ],
                    [
                      { id: "Apa isi paketnya?", en: "What is inside the packets?" },
                      { id: "SPAN, EPC", en: "SPAN, EPC" },
                      { id: "Salinan paket penuh", en: "Full packet copies" },
                    ],
                    [
                      { id: "Berapa latency ke cabang?", en: "What is the latency to a branch?" },
                      { id: "IP SLA", en: "IP SLA" },
                      { id: "Hasil pengukuran aktif", en: "Active measurements" },
                    ],
                    [
                      { id: "Kapan interface turun?", en: "When did the interface go down?" },
                      { id: "Syslog, SNMP trap", en: "Syslog, SNMP trap" },
                      { id: "Kejadian berstempel waktu", en: "Time-stamped events" },
                    ],
                    [
                      { id: "Bagaimana tren CPU?", en: "What is the CPU trend?" },
                      { id: "SNMP, telemetry", en: "SNMP, telemetry" },
                      { id: "Data deret waktu", en: "Time-series data" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**Debug** menampilkan proses secara langsung tetapi memakai CPU. Batasi dengan **conditional debug** atau ACL, kirim keluaran ke buffer, dan hentikan dengan `undebug all`.",
                    en: "**Debug** shows processes live but uses CPU. Limit it with **conditional debug** or an ACL, send output to the buffer, and stop it with `undebug all`.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Debug yang aman", en: "Safe debugging" },
                  code: [
                    "R1(config)# no logging console",
                    "R1(config)# logging buffered 100000 debugging",
                    "R1(config)# service timestamps debug datetime msec",
                    "R1# debug condition interface GigabitEthernet0/0/1",
                    "R1# debug ip ospf adj",
                    "R1# show logging",
                    "R1# undebug all",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "SNMP dan Flexible NetFlow", en: "SNMP and Flexible NetFlow" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**SNMP trap** dikirim tanpa konfirmasi, sedangkan **inform** meminta balasan dan dikirim ulang jika gagal. Polling memakai UDP 161 dan notifikasi memakai UDP 162.",
                    en: "An **SNMP trap** is sent without confirmation, while an **inform** asks for a reply and is resent if it fails. Polling uses UDP 161 and notifications use UDP 162.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "**Flexible NetFlow** terdiri dari empat bagian: **flow record** (field `match` dan `collect`), **flow exporter** (tujuan), **flow monitor** (gabungan keduanya), dan pemasangan di interface.",
                    en: "**Flexible NetFlow** has four parts: the **flow record** (`match` and `collect` fields), the **flow exporter** (destination), the **flow monitor** (joins the two), and the interface attachment.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Flexible NetFlow", en: "Flexible NetFlow" },
                  code: [
                    "R1(config)# flow record REC-IPV4",
                    "R1(config-flow-record)# match ipv4 source address",
                    "R1(config-flow-record)# match ipv4 destination address",
                    "R1(config-flow-record)# match ipv4 protocol",
                    "R1(config-flow-record)# match transport destination-port",
                    "R1(config-flow-record)# collect counter bytes long",
                    "R1(config-flow-record)# collect counter packets long",
                    "R1(config)# flow exporter EXP-1",
                    "R1(config-flow-exporter)# destination 10.10.1.50",
                    "R1(config-flow-exporter)# transport udp 2055",
                    "R1(config-flow-exporter)# export-protocol netflow-v9",
                    "R1(config)# flow monitor MON-1",
                    "R1(config-flow-monitor)# record REC-IPV4",
                    "R1(config-flow-monitor)# exporter EXP-1",
                    "R1(config-flow-monitor)# cache timeout active 60",
                    "R1(config)# interface GigabitEthernet0/0/1",
                    "R1(config-if)# ip flow monitor MON-1 input",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "SPAN, RSPAN, dan ERSPAN", en: "SPAN, RSPAN, and ERSPAN" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Tiga jenis port mirroring", en: "Three kinds of port mirroring" },
                  head: [
                    { id: "Jenis", en: "Type" },
                    { id: "Jangkauan", en: "Reach" },
                    { id: "Cara membawa salinan", en: "How copies travel" },
                  ],
                  rows: [
                    [
                      { id: "SPAN", en: "SPAN" },
                      { id: "Satu switch", en: "One switch" },
                      { id: "Langsung ke port tujuan", en: "Straight to a destination port" },
                    ],
                    [
                      { id: "RSPAN", en: "RSPAN" },
                      { id: "Beberapa switch, Layer 2", en: "Several switches, Layer 2" },
                      { id: "VLAN khusus remote-span", en: "A dedicated remote-span VLAN" },
                    ],
                    [
                      { id: "ERSPAN", en: "ERSPAN" },
                      { id: "Melintasi Layer 3", en: "Across Layer 3" },
                      { id: "Tunnel GRE", en: "A GRE tunnel" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "SPAN dan ERSPAN source", en: "SPAN and an ERSPAN source" },
                  code: [
                    "SW1(config)# monitor session 1 source interface GigabitEthernet1/0/5 both",
                    "SW1(config)# monitor session 1 destination interface GigabitEthernet1/0/20",
                    "!",
                    "SW1(config)# monitor session 2 type erspan-source",
                    "SW1(config-mon-erspan-src)# source interface GigabitEthernet1/0/6",
                    "SW1(config-mon-erspan-src)# no shutdown",
                    "SW1(config-mon-erspan-src)# destination",
                    "SW1(config-mon-erspan-src-dst)# erspan-id 100",
                    "SW1(config-mon-erspan-src-dst)# ip address 10.10.1.60",
                    "SW1(config-mon-erspan-src-dst)# origin ip address 10.10.255.1",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "IP SLA dan Catalyst Center", en: "IP SLA and Catalyst Center" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**IP SLA** membuat trafik uji untuk mengukur reachability, latency, jitter, dan packet loss. Uji `udp-jitter` membutuhkan **responder** di sisi tujuan (`ip sla responder`). Hasilnya bisa dipakai object tracking untuk static route atau HSRP.",
                    en: "**IP SLA** generates test traffic to measure reachability, latency, jitter, and packet loss. The `udp-jitter` test needs a **responder** at the far end (`ip sla responder`). Object tracking can use the result for static routes or HSRP.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "**Catalyst Center** mengumpulkan telemetry dan memberi **health score** untuk jaringan, klien, dan aplikasi. Fitur AI membangun **baseline** dinamis sesuai kebiasaan jaringan, sehingga anomali terlihat tanpa ambang statis. **Path Trace** menampilkan jalur antar dua endpoint beserta ACL di jalan, dan **Command Runner** menjalankan perintah show dari jauh.",
                    en: "**Catalyst Center** collects telemetry and gives a **health score** to the network, clients, and applications. Its AI features build a dynamic **baseline** of normal behavior, so anomalies show without static thresholds. **Path Trace** displays the path between two endpoints with any ACLs on the way, and **Command Runner** runs show commands remotely.",
                  },
                },
              ],
            },
            {
              title: { id: "NETCONF dan RESTCONF", en: "NETCONF and RESTCONF" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "NETCONF dibandingkan RESTCONF", en: "NETCONF compared with RESTCONF" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "NETCONF", en: "NETCONF" },
                    { id: "RESTCONF", en: "RESTCONF" },
                  ],
                  rows: [
                    [
                      { id: "Transport", en: "Transport" },
                      { id: "SSH, TCP 830", en: "SSH, TCP 830" },
                      { id: "HTTPS, TCP 443", en: "HTTPS, TCP 443" },
                    ],
                    [
                      { id: "Format data", en: "Data format" },
                      { id: "XML", en: "XML" },
                      { id: "JSON atau XML", en: "JSON or XML" },
                    ],
                    [
                      { id: "Operasi", en: "Operations" },
                      { id: "get, get-config, edit-config, commit", en: "get, get-config, edit-config, commit" },
                      { id: "GET, POST, PUT, PATCH, DELETE", en: "GET, POST, PUT, PATCH, DELETE" },
                    ],
                    [
                      { id: "Datastore", en: "Datastore" },
                      { id: "running, candidate, startup", en: "running, candidate, startup" },
                      { id: "Satu datastore gabungan", en: "One combined datastore" },
                    ],
                    [
                      { id: "Transaksi dan lock", en: "Transactions and locks" },
                      { id: "Ya", en: "Yes" },
                      { id: "Tidak", en: "No" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Mengaktifkan API berbasis model", en: "Enabling the model-driven APIs" },
                  code: [
                    "R1(config)# username api privilege 15 secret LabApi123",
                    "R1(config)# aaa new-model",
                    "R1(config)# aaa authentication login default local",
                    "R1(config)# aaa authorization exec default local",
                    "R1(config)# netconf-yang",
                    "R1(config)# ip http secure-server",
                    "R1(config)# restconf",
                  ].join('\n'),
                },
                {
                  type: "code",
                  lang: "json",
                  title: {
                    id: "Balasan RESTCONF: GET /restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet1",
                    en: "RESTCONF reply: GET /restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet1",
                  },
                  code: [
                    "{",
                    "  \"ietf-interfaces:interface\": {",
                    "    \"name\": \"GigabitEthernet1\",",
                    "    \"type\": \"iana-if-type:ethernetCsmacd\",",
                    "    \"enabled\": true,",
                    "    \"ietf-ip:ipv4\": {",
                    "      \"address\": [{ \"ip\": \"10.10.20.48\", \"netmask\": \"255.255.255.0\" }]",
                    "    }",
                    "  }",
                    "}",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show flow monitor MON-1 cache",
              note: { id: "Alur yang sedang tercatat.", en: "Flows currently in the cache." },
            },
            {
              cmd: "show flow exporter EXP-1 statistics",
              note: { id: "Paket ekspor yang terkirim dan gagal.", en: "Export packets sent and failed." },
            },
            {
              cmd: "show monitor session all",
              note: {
                id: "Sumber, tujuan, dan arah setiap sesi SPAN.",
                en: "Source, destination, and direction of each SPAN session.",
              },
            },
            {
              cmd: "show ip sla statistics",
              note: {
                id: "Return code OK, RTT terakhir, jumlah sukses dan gagal.",
                en: "OK return code, latest RTT, and success and failure counts.",
              },
            },
            {
              cmd: "show netconf-yang sessions",
              note: { id: "Sesi NETCONF yang sedang terbuka.", en: "Open NETCONF sessions." },
            },
            {
              cmd: "show platform software yang-management process",
              note: {
                id: "Semua proses harus Running agar NETCONF dan RESTCONF bekerja.",
                en: "Every process must be Running for NETCONF and RESTCONF to work.",
              },
            },
          ],
          takeaways: [
            {
              id: "NetFlow menjawab siapa dan berapa banyak; SPAN menunjukkan isi paket.",
              en: "NetFlow answers who and how much; SPAN shows packet contents.",
            },
            {
              id: "RSPAN memakai VLAN khusus, ERSPAN memakai GRE lewat Layer 3.",
              en: "RSPAN uses a dedicated VLAN, ERSPAN uses GRE across Layer 3.",
            },
            {
              id: "IP SLA udp-jitter membutuhkan responder di perangkat tujuan.",
              en: "IP SLA udp-jitter needs a responder on the target device.",
            },
            {
              id: "NETCONF: SSH 830 dan XML. RESTCONF: HTTPS 443, JSON atau XML.",
              en: "NETCONF: SSH 830 and XML. RESTCONF: HTTPS 443, JSON or XML.",
            },
            {
              id: "Matikan logging console sebelum menjalankan debug di perangkat produksi.",
              en: "Turn off console logging before you debug a production device.",
            },
          ],
          lab: {
            title: { id: "NetFlow, SPAN, IP SLA, dan RESTCONF", en: "NetFlow, SPAN, IP SLA, and RESTCONF" },
            goal: {
              id: "R1 mengirim NetFlow, syslog, dan SNMP trap ke NMS, serta mengukur kualitas jalur ke R2 dengan IP SLA. SW1 menyalin trafik PC1 ke ANALYZER.",
              en: "R1 sends NetFlow, syslog, and SNMP traps to the NMS and measures path quality to R2 with IP SLA. SW1 copies PC1's traffic to the ANALYZER.",
            },
            topology: {
              height: 360,
              nodes: [
                {
                  name: "PC1",
                  type: "pc",
                  x: 90,
                  y: 68,
                  notes: ["10.10.1.10"],
                },
                {
                  name: "NMS",
                  type: "server",
                  x: 90,
                  y: 180,
                  notes: ["10.10.1.50"],
                },
                {
                  name: "ANALYZER",
                  type: "pc",
                  x: 90,
                  y: 300,
                  notes: ["Wireshark"],
                },
                {
                  name: "SW1",
                  type: "switch",
                  x: 310,
                  y: 180,
                  notes: ["10.10.1.2"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 510,
                  y: 180,
                  notes: [],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 715,
                  y: 180,
                  notes: ["IP SLA responder"],
                },
              ],
              links: [
                {
                  a: "PC1",
                  b: "SW1",
                  bPort: "Gi1/0/5",
                },
                {
                  a: "NMS",
                  b: "SW1",
                  bPort: "Gi1/0/6",
                },
                {
                  a: "ANALYZER",
                  b: "SW1",
                  bPort: "Gi1/0/20",
                  net: "SPAN",
                  kind: "tunnel",
                },
                {
                  a: "SW1",
                  b: "R1",
                  aPort: "Gi1/0/24",
                  bPort: "Gi0/0/1",
                },
                {
                  a: "R1",
                  b: "R2",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                },
              ],
              zones: [
                {
                  x: 5,
                  y: 8,
                  w: 390,
                  h: 344,
                  label: { id: "10.10.1.0/24", en: "10.10.1.0/24" },
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "service timestamps log datetime msec",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description WAN to R2",
                  " ip address 10.0.12.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description LAN",
                  " ip address 10.10.1.1 255.255.255.0",
                  " ip flow monitor MON-1 input",
                  " no shutdown",
                  "!",
                  "ip route 10.20.1.0 255.255.255.0 10.0.12.2",
                  "!",
                  "flow record REC-IPV4",
                  " match ipv4 protocol",
                  " match ipv4 source address",
                  " match ipv4 destination address",
                  " match transport source-port",
                  " match transport destination-port",
                  " collect counter bytes long",
                  " collect counter packets long",
                  "flow exporter EXP-1",
                  " destination 10.10.1.50",
                  " source GigabitEthernet0/0/1",
                  " transport udp 2055",
                  " export-protocol netflow-v9",
                  "flow monitor MON-1",
                  " exporter EXP-1",
                  " cache timeout active 60",
                  " record REC-IPV4",
                  "!",
                  "ip sla 10",
                  " udp-jitter 10.0.12.2 16384 codec g711ulaw",
                  " frequency 60",
                  "ip sla schedule 10 life forever start-time now",
                  "!",
                  "logging host 10.10.1.50",
                  "logging trap informational",
                  "!",
                  "snmp-server view ALL iso included",
                  "snmp-server group NMS-GRP v3 priv read ALL",
                  "snmp-server user nms NMS-GRP v3 auth sha LabAuth123 priv aes 128 LabPriv123",
                  "snmp-server enable traps snmp linkdown linkup",
                  "snmp-server host 10.10.1.50 version 3 priv nms",
                  "!",
                  "username api privilege 15 secret LabApi123",
                  "aaa new-model",
                  "aaa authentication login default local",
                  "aaa authorization exec default local",
                  "netconf-yang",
                  "ip http secure-server",
                  "restconf",
                ].join('\n'),
              },
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description WAN to R1",
                  " ip address 10.0.12.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface Loopback20",
                  " description Simulated branch LAN",
                  " ip address 10.20.1.1 255.255.255.0",
                  "!",
                  "ip route 10.10.1.0 255.255.255.0 10.0.12.1",
                  "!",
                  "ip sla responder",
                ].join('\n'),
              },
              {
                device: "SW1",
                code: [
                  "hostname SW1",
                  "!",
                  "interface range GigabitEthernet1/0/5 - 6",
                  " switchport mode access",
                  " spanning-tree portfast",
                  "!",
                  "interface GigabitEthernet1/0/20",
                  " description ANALYZER (SPAN destination)",
                  "!",
                  "interface GigabitEthernet1/0/24",
                  " description To R1",
                  " switchport mode access",
                  "!",
                  "interface Vlan1",
                  " ip address 10.10.1.2 255.255.255.0",
                  " no shutdown",
                  "!",
                  "ip default-gateway 10.10.1.1",
                  "!",
                  "monitor session 1 source interface GigabitEthernet1/0/5 both",
                  "monitor session 1 destination interface GigabitEthernet1/0/20",
                ].join('\n'),
              },
              {
                device: "NMS",
                title: { id: "Membaca interface R1 dari NMS", en: "Reading R1 interfaces from the NMS" },
                lang: "out",
                code: [
                  "curl --cacert lab-ca.pem -u api:LabApi123 \\",
                  "  -H \"Accept: application/yang-data+json\" \\",
                  "  https://10.10.1.1/restconf/data/ietf-interfaces:interfaces",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "Ping 10.20.1.1 dari PC1, lalu cari alurnya di `show flow monitor MON-1 cache` di R1.",
                en: "Ping 10.20.1.1 from PC1, then find the flow in `show flow monitor MON-1 cache` on R1.",
              },
              {
                id: "`show ip sla statistics 10` menampilkan return code OK, jitter, dan skor MOS.",
                en: "`show ip sla statistics 10` shows an OK return code, jitter, and a MOS score.",
              },
              {
                id: "Jalankan Wireshark di ANALYZER. Hanya trafik PC1 yang terlihat, bukan trafik NMS.",
                en: "Run Wireshark on the ANALYZER. You see PC1's traffic only, not the NMS traffic.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Bandwidth WAN penuh dan Anda perlu tahu host mana penyebabnya. Alat mana yang paling cepat menjawab?",
                en: "The WAN link is full and you need to know which host is responsible. Which tool answers fastest?",
              },
              options: [
                { id: "CDP", en: "CDP" },
                { id: "IP SLA", en: "IP SLA" },
                { id: "Syslog", en: "Syslog" },
                { id: "Flexible NetFlow", en: "Flexible NetFlow" },
              ],
              answer: 3,
              why: {
                id: "NetFlow merangkum trafik per sumber, tujuan, dan port. IP SLA hanya mengukur trafik uji buatannya sendiri.",
                en: "NetFlow summarizes traffic by source, destination, and port. IP SLA measures only the test traffic it generates.",
              },
            },
            {
              q: {
                id: "Komponen Flexible NetFlow mana yang menentukan field kunci sebuah alur?",
                en: "Which Flexible NetFlow component defines the key fields of a flow?",
              },
              options: [
                { id: "Flow record", en: "Flow record" },
                { id: "Flow exporter", en: "Flow exporter" },
                { id: "Flow monitor", en: "Flow monitor" },
                { id: "Flow sampler", en: "Flow sampler" },
              ],
              answer: 0,
              why: {
                id: "Perintah match di flow record adalah field kunci dan collect adalah field tambahan. Exporter hanya menentukan tujuan pengiriman.",
                en: "Match commands in the flow record are key fields and collect adds non-key fields. The exporter only sets where data is sent.",
              },
            },
            {
              q: {
                id: "Analyzer berada di data center, dipisahkan jaringan Layer 3 dari switch sumber. Fitur mana yang dipakai?",
                en: "The analyzer sits in a data center, separated from the source switch by a Layer 3 network. Which feature do you use?",
              },
              options: [
                { id: "RSPAN", en: "RSPAN" },
                { id: "VSPAN", en: "VSPAN" },
                { id: "ERSPAN", en: "ERSPAN" },
                { id: "SPAN", en: "SPAN" },
              ],
              answer: 2,
              why: {
                id: "ERSPAN membungkus salinan paket dalam GRE sehingga bisa dirutekan. RSPAN terbatas pada domain Layer 2.",
                en: "ERSPAN wraps copied packets in GRE so that they can be routed. RSPAN is limited to a Layer 2 domain.",
              },
            },
            {
              q: {
                id: "Perintah apa yang wajib ada pada VLAN yang dipakai RSPAN?",
                en: "Which command is required on the VLAN used for RSPAN?",
              },
              options: [
                { id: "remote-span", en: "remote-span" },
                { id: "name RSPAN", en: "name RSPAN" },
                { id: "private-vlan primary", en: "private-vlan primary" },
                { id: "mode trunk", en: "mode trunk" },
              ],
              answer: 0,
              why: {
                id: "Perintah remote-span mematikan MAC learning di VLAN itu dan harus ada di semua switch yang dilewati.",
                en: "The remote-span command disables MAC learning in the VLAN and must exist on every switch in the path.",
              },
            },
            {
              q: { id: "Apa perbedaan SNMP inform dan trap?", en: "What distinguishes an SNMP inform from a trap?" },
              options: [
                { id: "Trap hanya ada di SNMPv3", en: "Traps exist only in SNMPv3" },
                { id: "Inform meminta konfirmasi dari penerima", en: "An inform asks the receiver to acknowledge it" },
                { id: "Trap selalu terenkripsi", en: "A trap is always encrypted" },
                { id: "Inform memakai TCP 162", en: "An inform uses TCP 162" },
              ],
              answer: 1,
              why: {
                id: "Inform dikirim ulang sampai diakui, dengan biaya memori dan trafik lebih tinggi. Keduanya memakai UDP 162.",
                en: "Informs are resent until acknowledged, at a higher memory and traffic cost. Both use UDP 162.",
              },
            },
            {
              q: {
                id: "Operasi IP SLA mana yang mengukur kualitas jalur untuk suara?",
                en: "Which IP SLA operation measures path quality for voice?",
              },
              options: [
                { id: "tcp-connect", en: "tcp-connect" },
                { id: "icmp-echo", en: "icmp-echo" },
                { id: "http get", en: "http get" },
                { id: "udp-jitter", en: "udp-jitter" },
              ],
              answer: 3,
              why: {
                id: "udp-jitter mengukur jitter, packet loss, latency, dan dapat menghitung skor MOS. icmp-echo hanya memberi RTT dan reachability.",
                en: "udp-jitter measures jitter, packet loss, and latency, and can compute a MOS score. icmp-echo gives only RTT and reachability.",
              },
            },
            {
              q: {
                id: "Apa yang dibutuhkan agar IP SLA udp-jitter berfungsi dengan benar?",
                en: "What does IP SLA udp-jitter need in order to work properly?",
              },
              options: [
                { id: "NetFlow aktif di kedua ujung", en: "NetFlow enabled at both ends" },
                { id: "ip sla responder di perangkat tujuan", en: "ip sla responder on the target device" },
                { id: "SPAN session di jalur", en: "A SPAN session along the path" },
                { id: "HSRP aktif di interface sumber", en: "HSRP active on the source interface" },
              ],
              answer: 1,
              why: {
                id: "Responder memberi stempel waktu pada paket sehingga jitter dan latency bisa dihitung akurat.",
                en: "The responder time-stamps packets so jitter and latency can be calculated accurately.",
              },
            },
            {
              q: {
                id: "Transport apa yang dipakai NETCONF secara default?",
                en: "Which transport does NETCONF use by default?",
              },
              options: [
                { id: "Telnet pada TCP 23", en: "Telnet on TCP 23" },
                { id: "HTTPS pada TCP 443", en: "HTTPS on TCP 443" },
                { id: "gRPC pada TCP 57400", en: "gRPC on TCP 57400" },
                { id: "SSH pada TCP 830", en: "SSH on TCP 830" },
              ],
              answer: 3,
              why: {
                id: "NETCONF berjalan sebagai subsistem SSH di port 830 dan memakai XML. RESTCONF yang memakai HTTPS.",
                en: "NETCONF runs as an SSH subsystem on port 830 and uses XML. RESTCONF is the one that uses HTTPS.",
              },
            },
            {
              q: {
                id: "Metode RESTCONF mana yang memperbarui sebagian konfigurasi tanpa mengganti seluruh resource?",
                en: "Which RESTCONF method updates part of a configuration without replacing the entire resource?",
              },
              options: [
                { id: "GET", en: "GET" },
                { id: "PATCH", en: "PATCH" },
                { id: "PUT", en: "PUT" },
                { id: "POST", en: "POST" },
              ],
              answer: 1,
              why: {
                id: "PATCH menggabungkan perubahan ke resource yang ada. PUT mengganti isinya, dan POST membuat resource baru.",
                en: "PATCH merges changes into an existing resource. PUT replaces the content, and POST creates a new resource.",
              },
            },
            {
              q: {
                id: "Permintaan RESTCONF mendapat balasan 401. Apa artinya?",
                en: "A RESTCONF request returns 401. What does it mean?",
              },
              options: [
                { id: "Resource tidak ditemukan", en: "The resource was not found" },
                { id: "Server mengalami error internal", en: "The server had an internal error" },
                { id: "Autentikasi gagal", en: "Authentication failed" },
                { id: "Format data salah", en: "The data format is wrong" },
              ],
              answer: 2,
              why: {
                id: "401 berarti kredensial salah atau tidak dikirim. 404 untuk resource yang tidak ada, 400 untuk permintaan salah, dan 500 untuk error server.",
                en: "401 means missing or wrong credentials. 404 is for a missing resource, 400 for a bad request, and 500 for a server error.",
              },
            },
            {
              q: {
                id: "Header HTTP mana yang meminta balasan JSON dari RESTCONF?",
                en: "Which HTTP header requests a JSON reply from RESTCONF?",
              },
              options: [
                { id: "Accept: application/yang-data+json", en: "Accept: application/yang-data+json" },
                { id: "Content-Type: text/html", en: "Content-Type: text/html" },
                { id: "Authorization: application/json", en: "Authorization: application/json" },
                { id: "Accept: application/netconf+xml", en: "Accept: application/netconf+xml" },
              ],
              answer: 0,
              why: {
                id: "Accept menentukan format balasan yang diinginkan. Content-Type menjelaskan format data yang dikirim klien.",
                en: "Accept states the desired reply format. Content-Type describes the format of the data the client sends.",
              },
            },
            {
              q: {
                id: "Bagaimana cara Catalyst Center AI menemukan anomali tanpa ambang statis?",
                en: "How does Catalyst Center AI find anomalies without static thresholds?",
              },
              options: [
                { id: "Menjalankan debug all di setiap perangkat", en: "Runs debug all on every device" },
                { id: "Membandingkan data dengan baseline yang dipelajari", en: "Compares data with a learned baseline" },
                { id: "Membandingkan versi IOS XE", en: "Compares IOS XE versions" },
                { id: "Menunggu laporan dari pengguna", en: "Waits for user reports" },
              ],
              answer: 1,
              why: {
                id: "Machine learning membentuk rentang normal per lokasi dan waktu, lalu menandai penyimpangan. Ini mengurangi alarm palsu.",
                en: "Machine learning builds a normal range per site and time, then flags deviations. This reduces false alarms.",
              },
            },
            {
              q: {
                id: "Fitur Catalyst Center mana yang menampilkan hop dan ACL di antara dua endpoint?",
                en: "Which Catalyst Center feature shows the hops and ACLs between two endpoints?",
              },
              options: [
                { id: "SWIM", en: "SWIM" },
                { id: "Plug and Play", en: "Plug and Play" },
                { id: "Path Trace", en: "Path Trace" },
                { id: "Command Runner", en: "Command Runner" },
              ],
              answer: 2,
              why: {
                id: "Path Trace menghitung jalur dan menunjukkan titik blokir. SWIM mengelola image, sedangkan Plug and Play untuk onboarding perangkat.",
                en: "Path Trace computes the path and shows where it is blocked. SWIM manages images, and Plug and Play onboards devices.",
              },
            },
            {
              q: {
                id: "Praktik mana yang paling aman sebelum menjalankan debug di router produksi?",
                en: "Which practice is safest before you debug a production router?",
              },
              options: [
                { id: "Tingkatkan logging console ke level 7", en: "Raise console logging to level 7" },
                { id: "Matikan CEF agar semua paket terlihat", en: "Disable CEF so all packets are visible" },
                { id: "Jalankan debug all agar data lengkap", en: "Run debug all for complete data" },
                {
                  id: "Matikan logging console dan pakai conditional debug",
                  en: "Disable console logging and use conditional debug",
                },
              ],
              answer: 3,
              why: {
                id: "Console yang lambat dapat membuat CPU penuh. Conditional debug membatasi keluaran ke interface atau alamat tertentu.",
                en: "The slow console can drive CPU to its limit. Conditional debug limits output to one interface or address.",
              },
            },
            {
              q: {
                id: "Port SPAN destination terhubung ke PC, tetapi PC itu kehilangan akses jaringan. Mengapa?",
                en: "A PC is connected to a SPAN destination port and loses network access. Why?",
              },
              options: [
                { id: "SPAN mengubah VLAN semua port", en: "SPAN changes the VLAN of every port" },
                { id: "SPAN mematikan port sumber", en: "SPAN shuts down the source port" },
                { id: "PC harus memakai GRE", en: "The PC must use GRE" },
                {
                  id: "Port tujuan SPAN tidak meneruskan trafik biasa",
                  en: "A SPAN destination port does not forward normal traffic",
                },
              ],
              answer: 3,
              why: {
                id: "Port tujuan hanya mengirim salinan trafik dan tidak ikut switching normal, kecuali opsi ingress diaktifkan.",
                en: "The destination port only sends mirrored copies and does not take part in normal switching, unless the ingress option is enabled.",
              },
            },
            {
              q: {
                id: "Datastore NETCONF mana yang memungkinkan perubahan disiapkan sebelum commit?",
                en: "Which NETCONF datastore lets you stage changes before a commit?",
              },
              options: [
                { id: "operational", en: "operational" },
                { id: "candidate", en: "candidate" },
                { id: "running", en: "running" },
                { id: "startup", en: "startup" },
              ],
              answer: 1,
              why: {
                id: "Perubahan di candidate belum berlaku sampai operasi commit. Pada IOS XE fitur ini diaktifkan lewat netconf-yang feature candidate-datastore.",
                en: "Changes in candidate take no effect until commit. On IOS XE it is enabled with netconf-yang feature candidate-datastore.",
              },
            },
            {
              q: {
                id: "Log perangkat menampilkan waktu tidak konsisten antar router sehingga kejadian sulit dikorelasikan. Apa perbaikan utamanya?",
                en: "Device logs show inconsistent times across routers, making events hard to correlate. What is the main fix?",
              },
              options: [
                { id: "Konfigurasi NTP di semua perangkat", en: "Configure NTP on all devices" },
                { id: "Kirim log lewat TCP", en: "Send logs over TCP" },
                { id: "Naikkan severity logging ke 7", en: "Raise logging severity to 7" },
                { id: "Ganti syslog dengan SNMP trap", en: "Replace syslog with SNMP traps" },
              ],
              answer: 0,
              why: {
                id: "Korelasi membutuhkan jam yang sama. Tambahkan juga service timestamps log datetime msec agar waktunya rinci.",
                en: "Correlation needs a common clock. Add service timestamps log datetime msec for detailed times.",
              },
            },
            {
              q: {
                id: "NetFlow collector tidak menerima data, padahal cache berisi alur. Apa yang diperiksa?",
                en: "The NetFlow collector receives nothing even though the cache has flows. What should you check?",
              },
              options: [
                { id: "Alamat dan port UDP pada flow exporter", en: "The address and UDP port in the flow exporter" },
                { id: "Arah input pada interface", en: "The input direction on the interface" },
                { id: "Field match pada flow record", en: "The match fields in the flow record" },
                { id: "Versi SNMP pada collector", en: "The SNMP version on the collector" },
              ],
              answer: 0,
              why: {
                id: "Cache berisi alur berarti record, monitor, dan interface sudah benar. Masalahnya ada di pengiriman: exporter, routing, atau firewall.",
                en: "Flows in the cache mean the record, monitor, and interface are correct. The issue is in delivery: the exporter, routing, or a firewall.",
              },
            },
            {
              q: {
                id: "Apa keunggulan streaming telemetry dibanding polling SNMP?",
                en: "What advantage does streaming telemetry have over SNMP polling?",
              },
              options: [
                { id: "Hanya bekerja pada perangkat lama", en: "It works only on legacy devices" },
                { id: "Selalu memakai community string", en: "It always uses a community string" },
                {
                  id: "Perangkat mengirim data terus tanpa diminta",
                  en: "The device pushes data continuously without being asked",
                },
                { id: "Tidak membutuhkan model data", en: "It needs no data models" },
              ],
              answer: 2,
              why: {
                id: "Model push memberi data lebih rapat dengan beban CPU lebih rendah. Telemetry justru memakai model YANG.",
                en: "The push model provides finer data with lower CPU load. Telemetry does rely on YANG models.",
              },
            },
            {
              q: {
                id: "Perintah mana yang menampilkan apakah IP SLA berhasil dan RTT terakhirnya?",
                en: "Which command shows whether an IP SLA succeeded and its latest RTT?",
              },
              options: [
                { id: "show track brief", en: "show track brief" },
                { id: "show ip sla application", en: "show ip sla application" },
                { id: "show ip sla statistics", en: "show ip sla statistics" },
                { id: "show ip route track-table", en: "show ip route track-table" },
              ],
              answer: 2,
              why: {
                id: "Statistik memuat latest RTT, return code, serta jumlah sukses dan gagal. show track hanya menampilkan status objek up atau down.",
                en: "Statistics include the latest RTT, return code, and success and failure counts. show track shows only whether the object is up or down.",
              },
            },
          ],
        },
        {
          id: "ccnp-6",
          title: { id: "Security, Automation, dan AI", en: "Security, Automation, and AI" },
          summary: {
            id: "Mengamankan akses dan control plane, memahami Zero Trust dan segmentasi, lalu mengotomasi dengan Python, YANG, EEM, dan bantuan AI.",
            en: "Securing access and the control plane, understanding Zero Trust and segmentation, then automating with Python, YANG, EEM, and AI assistance.",
          },
          sections: [
            {
              title: { id: "AAA dan akses perangkat", en: "AAA and device access" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**AAA** menjawab tiga hal: siapa Anda (authentication), apa yang boleh dilakukan (authorization), dan apa yang sudah dilakukan (accounting). Selalu siapkan metode cadangan `local` agar perangkat tetap bisa diakses ketika server AAA mati.",
                    en: "**AAA** answers three things: who you are (authentication), what you may do (authorization), and what you did (accounting). Always include `local` as a fallback method so the device stays reachable when the AAA server is down.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "TACACS+ dibandingkan RADIUS", en: "TACACS+ compared with RADIUS" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "TACACS+", en: "TACACS+" },
                    { id: "RADIUS", en: "RADIUS" },
                  ],
                  rows: [
                    [
                      { id: "Transport", en: "Transport" },
                      { id: "TCP 49", en: "TCP 49" },
                      { id: "UDP 1812/1813", en: "UDP 1812/1813" },
                    ],
                    [
                      { id: "Enkripsi", en: "Encryption" },
                      { id: "Seluruh isi paket", en: "Entire packet body" },
                      { id: "Hanya password", en: "Password only" },
                    ],
                    [
                      { id: "AAA", en: "AAA" },
                      { id: "Tiga fungsi terpisah", en: "Three separate functions" },
                      { id: "Authentication dan authorization digabung", en: "Authentication and authorization combined" },
                    ],
                    [
                      { id: "Paling cocok untuk", en: "Best for" },
                      { id: "Administrasi perangkat", en: "Device administration" },
                      { id: "Akses jaringan, 802.1X", en: "Network access, 802.1X" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "AAA TACACS+ dengan fallback lokal", en: "TACACS+ AAA with local fallback" },
                  code: [
                    "R1(config)# aaa new-model",
                    "R1(config)# username admin privilege 15 algorithm-type scrypt secret KunciLab",
                    "R1(config)# tacacs server ISE-1",
                    "R1(config-server-tacacs)# address ipv4 10.10.1.20",
                    "R1(config-server-tacacs)# key TacacsLab",
                    "R1(config)# aaa group server tacacs+ ISE-GRP",
                    "R1(config-sg-tacacs+)# server name ISE-1",
                    "R1(config)# aaa authentication login default group ISE-GRP local",
                    "R1(config)# aaa authorization exec default group ISE-GRP local if-authenticated",
                    "R1(config)# aaa accounting commands 15 default start-stop group ISE-GRP",
                    "R1(config)# line vty 0 15",
                    "R1(config-line)# transport input ssh",
                    "R1(config-line)# exec-timeout 10 0",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "CoPP: melindungi control plane", en: "CoPP: protecting the control plane" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Control Plane Policing (CoPP)** membatasi trafik yang ditujukan ke CPU perangkat, memakai MQC yang sama dengan QoS. Beri tempat cukup untuk routing protocol, batasi ICMP dan manajemen, dan mulai dengan aksi `transmit` pada kedua kondisi untuk mengukur sebelum memblokir.",
                    en: "**Control Plane Policing (CoPP)** limits traffic destined to the device CPU, using the same MQC as QoS. Leave enough room for routing protocols, limit ICMP and management, and start with `transmit` for both actions to measure before you drop.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "CoPP untuk ICMP dan SSH", en: "CoPP for ICMP and SSH" },
                  code: [
                    "R1(config)# ip access-list extended COPP-ICMP",
                    "R1(config-ext-nacl)# permit icmp any any",
                    "R1(config)# ip access-list extended COPP-SSH",
                    "R1(config-ext-nacl)# permit tcp 10.10.0.0 0.0.255.255 any eq 22",
                    "R1(config)# class-map match-all CM-ICMP",
                    "R1(config-cmap)# match access-group name COPP-ICMP",
                    "R1(config)# class-map match-all CM-SSH",
                    "R1(config-cmap)# match access-group name COPP-SSH",
                    "R1(config)# policy-map PM-COPP",
                    "R1(config-pmap)# class CM-ICMP",
                    "R1(config-pmap-c)# police 32000 conform-action transmit exceed-action drop",
                    "R1(config-pmap)# class CM-SSH",
                    "R1(config-pmap-c)# police 128000 conform-action transmit exceed-action drop",
                    "R1(config)# control-plane",
                    "R1(config-cp)# service-policy input PM-COPP",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Zero Trust, SASE, MACsec, dan TrustSec", en: "Zero Trust, SASE, MACsec, and TrustSec" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Komponen desain keamanan", en: "Security design components" },
                  head: [
                    { id: "Istilah", en: "Term" },
                    { id: "Inti", en: "Core idea" },
                  ],
                  rows: [
                    [
                      { id: "Zero Trust", en: "Zero Trust" },
                      {
                        id: "Tidak ada kepercayaan berdasarkan lokasi; verifikasi setiap akses",
                        en: "No trust based on location; verify every access",
                      },
                    ],
                    [
                      { id: "SASE", en: "SASE" },
                      {
                        id: "SD-WAN dan keamanan cloud (SWG, CASB, ZTNA, FWaaS) dalam satu layanan",
                        en: "SD-WAN and cloud security (SWG, CASB, ZTNA, FWaaS) as one service",
                      },
                    ],
                    [
                      { id: "MACsec (802.1AE)", en: "MACsec (802.1AE)" },
                      { id: "Enkripsi Layer 2 hop demi hop", en: "Hop-by-hop Layer 2 encryption" },
                    ],
                    [
                      { id: "TrustSec", en: "TrustSec" },
                      { id: "Kebijakan berdasarkan SGT, bukan alamat IP", en: "Policy based on SGTs, not IP addresses" },
                    ],
                    [
                      { id: "NGFW", en: "NGFW" },
                      { id: "Inspeksi aplikasi, IPS, dan URL", en: "Application inspection, IPS, and URL filtering" },
                    ],
                    [
                      { id: "EDR / XDR", en: "EDR / XDR" },
                      {
                        id: "Deteksi ancaman di endpoint dan lintas domain",
                        en: "Threat detection on endpoints and across domains",
                      },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**TrustSec** bekerja dalam tiga tahap: **klasifikasi** (ISE memberi SGT saat login), **propagasi** (inline tagging atau SXP), dan **enforcement** (SGACL di dekat tujuan).",
                    en: "**TrustSec** works in three stages: **classification** (ISE assigns an SGT at login), **propagation** (inline tagging or SXP), and **enforcement** (SGACLs near the destination).",
                  },
                },
              ],
            },
            {
              title: { id: "Python, JSON, YANG, dan EEM", en: "Python, JSON, YANG, and EEM" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**YANG** adalah bahasa pemodelan data: ia menentukan struktur dan tipe, bukan nilainya. Data yang mengikuti model lalu ditulis dalam XML atau JSON. Unsur utamanya adalah `container` (kelompok), `list` (banyak entri dengan `key`), dan `leaf` (satu nilai).",
                    en: "**YANG** is a data modeling language: it defines structure and types, not values. Data that follows the model is then written as XML or JSON. Its main elements are `container` (a group), `list` (many entries with a `key`), and `leaf` (one value).",
                  },
                },
                {
                  type: "code",
                  lang: "py",
                  title: { id: "Membaca interface lewat RESTCONF", en: "Reading interfaces over RESTCONF" },
                  code: [
                    "import requests",
                    "",
                    "url = \"https://10.10.20.48/restconf/data/ietf-interfaces:interfaces\"",
                    "headers = {\"Accept\": \"application/yang-data+json\"}",
                    "",
                    "response = requests.get(url, headers=headers,",
                    "                        auth=(\"api\", \"LabApi123\"),",
                    "                        verify=\"lab-ca.pem\", timeout=10)",
                    "response.raise_for_status()",
                    "",
                    "for item in response.json()[\"ietf-interfaces:interfaces\"][\"interface\"]:",
                    "    status = \"up\" if item[\"enabled\"] else \"down\"",
                    "    print(item[\"name\"], status)",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "**EEM applet** bereaksi terhadap kejadian langsung di perangkat: `event` sebagai pemicu dan `action` sebagai langkah yang dijalankan sesuai urutan label.",
                    en: "An **EEM applet** reacts to events on the device itself: `event` is the trigger and `action` lines run in label order.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: {
                    id: "EEM: hidupkan kembali interface yang dimatikan",
                    en: "EEM: bring back an interface that was shut down",
                  },
                  code: [
                    "R1(config)# event manager applet WAN-UP",
                    "R1(config-applet)# event syslog pattern \"Interface GigabitEthernet0/0/0, changed state to administratively down\"",
                    "R1(config-applet)# action 1.0 cli command \"enable\"",
                    "R1(config-applet)# action 2.0 cli command \"configure terminal\"",
                    "R1(config-applet)# action 3.0 cli command \"interface GigabitEthernet0/0/0\"",
                    "R1(config-applet)# action 4.0 cli command \"no shutdown\"",
                    "R1(config-applet)# action 5.0 syslog msg \"WAN interface restored by EEM\"",
                  ].join('\n'),
                },
                {
                  type: "table",
                  caption: { id: "Alat otomasi konfigurasi", en: "Configuration automation tools" },
                  head: [
                    { id: "Alat", en: "Tool" },
                    { id: "Agent", en: "Agent" },
                    { id: "Bahasa", en: "Language" },
                    { id: "Model", en: "Model" },
                  ],
                  rows: [
                    [
                      { id: "Ansible", en: "Ansible" },
                      { id: "Tidak", en: "No" },
                      { id: "YAML", en: "YAML" },
                      { id: "Push", en: "Push" },
                    ],
                    [
                      { id: "Terraform", en: "Terraform" },
                      { id: "Tidak", en: "No" },
                      { id: "HCL", en: "HCL" },
                      { id: "Push, deklaratif", en: "Push, declarative" },
                    ],
                    [
                      { id: "Puppet", en: "Puppet" },
                      { id: "Ya (umumnya)", en: "Yes (usually)" },
                      { id: "Puppet DSL", en: "Puppet DSL" },
                      { id: "Pull", en: "Pull" },
                    ],
                    [
                      { id: "Chef", en: "Chef" },
                      { id: "Ya", en: "Yes" },
                      { id: "Ruby", en: "Ruby" },
                      { id: "Pull", en: "Pull" },
                    ],
                  ],
                },
              ],
            },
            {
              title: { id: "AI dalam operasi jaringan", en: "AI in network operations" },
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      id: "**Machine learning** menemukan pola dan anomali dari data; **generative AI** menghasilkan teks, konfigurasi, dan kode.",
                      en: "**Machine learning** finds patterns and anomalies in data; **generative AI** produces text, configurations, and code.",
                    },
                    {
                      id: "Model bahasa dapat **berhalusinasi**: periksa perintah yang disarankan di lab sebelum dipakai di produksi.",
                      en: "Language models can **hallucinate**: test suggested commands in a lab before production.",
                    },
                    {
                      id: "Jangan mengirim konfigurasi yang memuat password, kunci, atau topologi rahasia ke layanan AI publik.",
                      en: "Do not send configurations that contain passwords, keys, or confidential topology to public AI services.",
                    },
                    {
                      id: "**Prompt** yang baik menyebutkan platform, versi, tujuan, dan batasan. **RAG** menambahkan dokumen terpercaya agar jawaban lebih akurat.",
                      en: "A good **prompt** states platform, version, goal, and constraints. **RAG** adds trusted documents to make answers more accurate.",
                    },
                  ],
                },
              ],
            },
            {
              title: { id: "Zero Trust dan SASE lebih dalam", en: "Zero Trust and SASE in depth" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Zero Trust** mengganti pertanyaan \"dari mana koneksi ini datang?\" menjadi \"siapa, dengan perangkat apa, dan boleh mengakses apa?\". Berada di jaringan kantor tidak lagi berarti dipercaya. Akses diberikan sesempit mungkin, lalu dievaluasi terus selama sesi berjalan.",
                    en: "**Zero Trust** replaces \"where does this connection come from?\" with \"who is it, on which device, and what may they access?\". Being on the office network no longer means being trusted. Access is as narrow as possible and is evaluated throughout the session.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Zero Trust di tiga area Cisco", en: "Zero Trust in three Cisco areas" },
                  head: [
                    { id: "Area", en: "Area" },
                    { id: "Yang dilindungi", en: "What it protects" },
                    { id: "Contoh kontrol", en: "Example controls" },
                  ],
                  rows: [
                    [
                      { id: "Workforce", en: "Workforce" },
                      { id: "Pengguna dan perangkatnya", en: "Users and their devices" },
                      { id: "MFA dan pemeriksaan postur dengan Duo", en: "MFA and posture checks with Duo" },
                    ],
                    [
                      { id: "Workplace", en: "Workplace" },
                      { id: "Jaringan kantor dan IoT", en: "Office network and IoT" },
                      { id: "802.1X, ISE, SGT, dan SD-Access", en: "802.1X, ISE, SGTs, and SD-Access" },
                    ],
                    [
                      { id: "Workload", en: "Workload" },
                      { id: "Aplikasi dan server", en: "Applications and servers" },
                      { id: "Microsegmentation dengan Secure Workload", en: "Microsegmentation with Secure Workload" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**SASE (Secure Access Service Edge)** memindahkan keamanan ke cloud, dekat dengan pengguna. Bagian jaringannya adalah SD-WAN, dan bagian keamanannya disebut **SSE (Security Service Edge)**.",
                    en: "**SASE (Secure Access Service Edge)** moves security into the cloud, close to users. Its network half is SD-WAN, and its security half is called **SSE (Security Service Edge)**.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Komponen keamanan SASE", en: "SASE security components" },
                  head: [
                    { id: "Komponen", en: "Component" },
                    { id: "Tugas", en: "Job" },
                  ],
                  rows: [
                    [
                      { id: "SWG (secure web gateway)", en: "SWG (secure web gateway)" },
                      { id: "Menyaring trafik web dan malware", en: "Filters web traffic and malware" },
                    ],
                    [
                      { id: "CASB", en: "CASB" },
                      { id: "Mengawasi pemakaian aplikasi SaaS dan data di dalamnya", en: "Watches SaaS use and the data in it" },
                    ],
                    [
                      { id: "ZTNA", en: "ZTNA" },
                      {
                        id: "Memberi akses per aplikasi, pengganti VPN penuh",
                        en: "Gives per-application access instead of a full VPN",
                      },
                    ],
                    [
                      { id: "FWaaS", en: "FWaaS" },
                      { id: "Firewall di cloud untuk semua port dan protokol", en: "A cloud firewall for all ports and protocols" },
                    ],
                    [
                      { id: "DNS security", en: "DNS security" },
                      {
                        id: "Memblokir domain berbahaya sebelum koneksi dibuat",
                        en: "Blocks malicious domains before a connection starts",
                      },
                    ],
                  ],
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "VPN klasik memasukkan pengguna ke jaringan. ZTNA hanya membuka satu aplikasi, sehingga akun yang dicuri tidak bisa menjelajah server lain.",
                      en: "A classic VPN places users on the network. ZTNA opens one application only, so a stolen account cannot roam to other servers.",
                    },
                    {
                      id: "Contoh alur: karyawan di rumah membuka aplikasi internal. Identitas diperiksa dengan MFA, laptop diperiksa posturnya, lalu ZTNA membuka aplikasi itu saja dan mencatat aksesnya.",
                      en: "Example flow: an employee at home opens an internal application. MFA checks the identity, posture checks the laptop, then ZTNA opens only that application and logs the access.",
                    },
                    {
                      id: "Mulai bertahap: inventaris pengguna dan perangkat, aktifkan MFA, jalankan 802.1X dalam monitor mode, lalu terapkan segmentasi.",
                      en: "Go step by step: inventory users and devices, turn on MFA, run 802.1X in monitor mode, then enforce segmentation.",
                    },
                  ],
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show aaa servers",
              note: {
                id: "Status UP atau DEAD dan jumlah permintaan ke setiap server.",
                en: "UP or DEAD state and request counts for each server.",
              },
            },
            {
              cmd: "test aaa group ISE-GRP admin KunciLab new-code",
              note: { id: "Menguji autentikasi tanpa logout.", en: "Tests authentication without logging out." },
            },
            {
              cmd: "show policy-map control-plane",
              note: {
                id: "Paket conform dan exceed pada setiap kelas CoPP.",
                en: "Conformed and exceeded packets in each CoPP class.",
              },
            },
            {
              cmd: "show macsec interface Gi1/0/1",
              note: { id: "Status enkripsi dan cipher suite.", en: "Encryption status and cipher suite." },
            },
            {
              cmd: "show cts role-based permissions",
              note: { id: "SGACL yang berlaku antar SGT.", en: "SGACLs in force between SGTs." },
            },
            {
              cmd: "show event manager policy registered",
              note: { id: "Applet EEM yang aktif dan pemicunya.", en: "Active EEM applets and their triggers." },
            },
          ],
          takeaways: [
            {
              id: "TACACS+ untuk administrasi perangkat, RADIUS untuk akses jaringan.",
              en: "TACACS+ for device administration, RADIUS for network access.",
            },
            {
              id: "CoPP memakai MQC dan dipasang di bawah control-plane.",
              en: "CoPP uses MQC and is applied under control-plane.",
            },
            {
              id: "MACsec mengenkripsi per hop di Layer 2; IPsec mengenkripsi ujung ke ujung di Layer 3.",
              en: "MACsec encrypts hop by hop at Layer 2; IPsec encrypts end to end at Layer 3.",
            },
            {
              id: "YANG adalah model, JSON dan XML adalah bentuk datanya, NETCONF dan RESTCONF adalah pengangkutnya.",
              en: "YANG is the model, JSON and XML are the encodings, NETCONF and RESTCONF are the transports.",
            },
            {
              id: "Perlakukan keluaran AI sebagai draf yang wajib diverifikasi.",
              en: "Treat AI output as a draft that must be verified.",
            },
          ],
          lab: {
            title: { id: "AAA, CoPP, MACsec, dan EEM", en: "AAA, CoPP, MACsec, and EEM" },
            goal: {
              id: "ADMIN masuk ke R1 lewat SSH dengan akun dari ISE. Jika ISE mati, akun lokal dipakai. CoPP membatasi ICMP dan SSH ke CPU R1, dan link antar switch dienkripsi MACsec.",
              en: "ADMIN logs in to R1 over SSH with an account from ISE. If ISE is down, the local account is used. CoPP limits ICMP and SSH to R1's CPU, and the link between switches is encrypted with MACsec.",
            },
            topology: {
              height: 300,
              nodes: [
                {
                  name: "ADMIN",
                  type: "pc",
                  x: 95,
                  y: 75,
                  notes: ["10.10.1.30"],
                },
                {
                  name: "ISE",
                  type: "server",
                  x: 95,
                  y: 220,
                  notes: ["10.10.1.20"],
                },
                {
                  name: "SW1",
                  type: "switch",
                  x: 290,
                  y: 145,
                  notes: ["10.10.1.2"],
                },
                {
                  name: "SW2",
                  type: "switch",
                  x: 505,
                  y: 145,
                  notes: ["10.10.1.3"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 710,
                  y: 145,
                  notes: ["10.10.1.1"],
                },
              ],
              links: [
                {
                  a: "ADMIN",
                  b: "SW1",
                  bPort: "Gi1/0/1",
                },
                {
                  a: "ISE",
                  b: "SW1",
                  bPort: "Gi1/0/2",
                },
                {
                  a: "SW1",
                  b: "SW2",
                  aPort: "Te1/1/1",
                  bPort: "Te1/1/1",
                  net: "MACsec",
                  kind: "tunnel",
                },
                {
                  a: "SW2",
                  b: "R1",
                  aPort: "Gi1/0/24",
                  bPort: "Gi0/0/1",
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "ip domain name lab.example",
                  "! Run once in configuration mode: crypto key generate rsa modulus 3072",
                  "ip ssh version 2",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description LAN",
                  " ip address 10.10.1.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "aaa new-model",
                  "username admin privilege 15 algorithm-type scrypt secret KunciLab",
                  "tacacs server ISE-1",
                  " address ipv4 10.10.1.20",
                  " key TacacsLab",
                  "aaa group server tacacs+ ISE-GRP",
                  " server name ISE-1",
                  "aaa authentication login default group ISE-GRP local",
                  "aaa authorization exec default group ISE-GRP local if-authenticated",
                  "aaa accounting commands 15 default start-stop group ISE-GRP",
                  "!",
                  "line vty 0 15",
                  " transport input ssh",
                  " exec-timeout 10 0",
                  "!",
                  "ip access-list extended COPP-ICMP",
                  " permit icmp any any",
                  "ip access-list extended COPP-SSH",
                  " permit tcp 10.10.1.0 0.0.0.255 any eq 22",
                  "class-map match-all CM-ICMP",
                  " match access-group name COPP-ICMP",
                  "class-map match-all CM-SSH",
                  " match access-group name COPP-SSH",
                  "policy-map PM-COPP",
                  " class CM-ICMP",
                  "  police 32000 conform-action transmit exceed-action drop",
                  " class CM-SSH",
                  "  police 128000 conform-action transmit exceed-action drop",
                  "control-plane",
                  " service-policy input PM-COPP",
                  "!",
                  "event manager applet CONFIG-CHANGED",
                  " event syslog pattern \"%SYS-5-CONFIG_I\"",
                  " action 1.0 syslog msg \"Configuration changed on R1, review the AAA accounting log\"",
                ].join('\n'),
              },
              {
                device: "SW1",
                code: [
                  "hostname SW1",
                  "!",
                  "key chain MKA-KEY macsec",
                  " key 01",
                  "  cryptographic-algorithm aes-256-cmac",
                  "  key-string 0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF",
                  "!",
                  "mka policy MKA-256",
                  " macsec-cipher-suite gcm-aes-256",
                  "!",
                  "interface TenGigabitEthernet1/1/1",
                  " description MACsec link to SW2",
                  " switchport mode trunk",
                  " macsec network-link",
                  " mka policy MKA-256",
                  " mka pre-shared-key key-chain MKA-KEY",
                  "!",
                  "interface Vlan1",
                  " ip address 10.10.1.2 255.255.255.0",
                  " no shutdown",
                  "!",
                  "ip default-gateway 10.10.1.1",
                  "!",
                  "interface range GigabitEthernet1/0/1 - 2",
                  " switchport mode access",
                  " spanning-tree portfast",
                ].join('\n'),
              },
              {
                device: "SW2",
                code: [
                  "hostname SW2",
                  "!",
                  "key chain MKA-KEY macsec",
                  " key 01",
                  "  cryptographic-algorithm aes-256-cmac",
                  "  key-string 0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF",
                  "!",
                  "mka policy MKA-256",
                  " macsec-cipher-suite gcm-aes-256",
                  "!",
                  "interface TenGigabitEthernet1/1/1",
                  " description MACsec link to SW1",
                  " switchport mode trunk",
                  " macsec network-link",
                  " mka policy MKA-256",
                  " mka pre-shared-key key-chain MKA-KEY",
                  "!",
                  "interface Vlan1",
                  " ip address 10.10.1.3 255.255.255.0",
                  " no shutdown",
                  "!",
                  "ip default-gateway 10.10.1.1",
                  "!",
                  "interface GigabitEthernet1/0/24",
                  " description To R1",
                  " switchport mode access",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show mka sessions` di SW1 menampilkan status Secured.",
                en: "`show mka sessions` on SW1 shows the Secured status.",
              },
              {
                id: "Kirim ping dalam jumlah besar dari ADMIN ke 10.10.1.1. Counter exceeded di `show policy-map control-plane` harus naik.",
                en: "Send a large burst of pings from ADMIN to 10.10.1.1. The exceeded counter in `show policy-map control-plane` should rise.",
              },
              {
                id: "Matikan ISE lalu masuk ke R1 dengan akun lokal `admin`. Setelah ISE hidup, akun lokal ditolak kecuali juga ada di ISE.",
                en: "Turn off ISE and log in to R1 with the local `admin` account. Once ISE is back, the local account is refused unless it also exists on ISE.",
              },
              {
                id: "Uji CoPP dari console, karena batas yang terlalu ketat bisa memutus sesi SSH Anda.",
                en: "Test CoPP from the console, because a limit that is too tight can cut off your SSH session.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Protokol AAA mana yang mengenkripsi seluruh isi paket dan memisahkan ketiga fungsi AAA?",
                en: "Which AAA protocol encrypts the whole packet body and separates all three AAA functions?",
              },
              options: [
                { id: "LDAP", en: "LDAP" },
                { id: "TACACS+", en: "TACACS+" },
                { id: "Kerberos", en: "Kerberos" },
                { id: "RADIUS", en: "RADIUS" },
              ],
              answer: 1,
              why: {
                id: "TACACS+ memakai TCP 49 dan mendukung otorisasi per perintah. RADIUS hanya menyembunyikan password.",
                en: "TACACS+ uses TCP 49 and supports per-command authorization. RADIUS hides only the password.",
              },
            },
            {
              q: {
                id: "Pada \"aaa authentication login default group tacacs+ local\", kapan database lokal dipakai?",
                en: "In \"aaa authentication login default group tacacs+ local\", when is the local database used?",
              },
              options: [
                { id: "Saat password ditolak TACACS+", en: "When TACACS+ rejects the password" },
                { id: "Hanya untuk login lewat console", en: "Only for console logins" },
                { id: "Saat semua server TACACS+ tidak menjawab", en: "When no TACACS+ server responds" },
                { id: "Selalu lebih dulu daripada TACACS+", en: "Always before TACACS+" },
              ],
              answer: 2,
              why: {
                id: "Metode berikutnya dicoba hanya jika metode sebelumnya error atau timeout. Penolakan (FAIL) langsung mengakhiri proses.",
                en: "The next method is tried only when the previous one errors or times out. A rejection (FAIL) ends the process at once.",
              },
            },
            {
              q: { id: "Apa tujuan utama CoPP?", en: "What is the main purpose of CoPP?" },
              options: [
                { id: "Mempercepat forwarding di hardware", en: "Speeds up hardware forwarding" },
                { id: "Membatasi bandwidth pengguna tamu", en: "Limits guest user bandwidth" },
                { id: "Mengenkripsi trafik antar router", en: "Encrypts traffic between routers" },
                { id: "Membatasi trafik yang menuju CPU perangkat", en: "Limits traffic destined to the device CPU" },
              ],
              answer: 3,
              why: {
                id: "CoPP melindungi control plane dari banjir trafik, misalnya ICMP atau SSH, agar routing protocol tetap stabil.",
                en: "CoPP protects the control plane from floods, such as ICMP or SSH, so routing protocols stay stable.",
              },
            },
            {
              q: { id: "Di mana service-policy CoPP dipasang?", en: "Where is the CoPP service-policy applied?" },
              options: [
                { id: "Di dalam router ospf", en: "Under router ospf" },
                { id: "Di setiap interface fisik", en: "On each physical interface" },
                { id: "Di mode konfigurasi control-plane", en: "In control-plane configuration mode" },
                { id: "Di line vty 0 15", en: "On line vty 0 15" },
              ],
              answer: 2,
              why: {
                id: "Perintahnya adalah control-plane lalu service-policy input. Satu kebijakan berlaku untuk semua paket menuju CPU.",
                en: "The commands are control-plane, then service-policy input. One policy covers every packet headed to the CPU.",
              },
            },
            {
              q: {
                id: "Prinsip mana yang paling tepat menggambarkan Zero Trust?",
                en: "Which principle best describes Zero Trust?",
              },
              options: [
                { id: "Pakai satu firewall kuat di perimeter", en: "Use one strong perimeter firewall" },
                { id: "Percayai semua perangkat di dalam LAN", en: "Trust every device inside the LAN" },
                { id: "Verifikasi setiap akses, di mana pun asalnya", en: "Verify every access, wherever it comes from" },
                { id: "Blokir semua akses dari internet", en: "Block all access from the internet" },
              ],
              answer: 2,
              why: {
                id: "Zero Trust menghapus kepercayaan bawaan berdasarkan lokasi dan memakai least privilege dengan verifikasi terus-menerus.",
                en: "Zero Trust removes implicit trust based on location and applies least privilege with continuous verification.",
              },
            },
            {
              q: { id: "SASE menggabungkan dua hal apa?", en: "SASE combines which two things?" },
              options: [
                { id: "VXLAN dan LISP", en: "VXLAN and LISP" },
                { id: "MPLS dan firewall perimeter", en: "MPLS and perimeter firewalls" },
                { id: "MACsec dan 802.1X", en: "MACsec and 802.1X" },
                { id: "SD-WAN dan keamanan berbasis cloud", en: "SD-WAN and cloud-delivered security" },
              ],
              answer: 3,
              why: {
                id: "SASE menyatukan konektivitas WAN dengan layanan seperti SWG, CASB, ZTNA, dan FWaaS dari cloud.",
                en: "SASE unites WAN connectivity with services such as SWG, CASB, ZTNA, and FWaaS delivered from the cloud.",
              },
            },
            {
              q: { id: "Di lapisan mana MACsec mengenkripsi trafik?", en: "At which layer does MACsec encrypt traffic?" },
              options: [
                { id: "Layer 3, ujung ke ujung", en: "Layer 3, end to end" },
                { id: "Layer 7, per aplikasi", en: "Layer 7, per application" },
                { id: "Layer 4, per sesi", en: "Layer 4, per session" },
                { id: "Layer 2, hop demi hop", en: "Layer 2, hop by hop" },
              ],
              answer: 3,
              why: {
                id: "MACsec (802.1AE) melindungi frame di satu link. Setiap switch membuka dan mengenkripsi ulang frame.",
                en: "MACsec (802.1AE) protects frames on one link. Each switch decrypts and re-encrypts the frame.",
              },
            },
            {
              q: {
                id: "Dalam TrustSec, apa dasar keputusan sebuah SGACL?",
                en: "In TrustSec, what does an SGACL base its decision on?",
              },
              options: [
                { id: "SGT sumber dan tujuan", en: "Source and destination SGTs" },
                { id: "VLAN sumber dan tujuan", en: "Source and destination VLANs" },
                { id: "IP sumber dan tujuan", en: "Source and destination IPs" },
                { id: "MAC sumber dan tujuan", en: "Source and destination MACs" },
              ],
              answer: 0,
              why: {
                id: "Kebijakan mengikuti peran pengguna, sehingga tetap berlaku ketika IP atau lokasi berubah.",
                en: "Policy follows the user's role, so it still applies when the IP or location changes.",
              },
            },
            {
              q: {
                id: "Bagaimana SGT disebarkan melalui perangkat yang tidak mendukung inline tagging?",
                en: "How are SGTs propagated across devices that do not support inline tagging?",
              },
              options: [
                { id: "Dengan LLDP", en: "With LLDP" },
                { id: "Dengan CDP", en: "With CDP" },
                { id: "Dengan SXP", en: "With SXP" },
                { id: "Dengan VTP", en: "With VTP" },
              ],
              answer: 2,
              why: {
                id: "SXP mengirim pemetaan IP ke SGT lewat TCP 64999 antar perangkat, tanpa mengubah frame.",
                en: "SXP sends IP-to-SGT mappings over TCP 64999 between devices without changing frames.",
              },
            },
            {
              q: {
                id: "Apa hasil dari len({\"r1\": 1, \"r2\": 2, \"r3\": 3}) pada Python?",
                en: "What does len({\"r1\": 1, \"r2\": 2, \"r3\": 3}) return in Python?",
              },
              options: [
                { id: "2", en: "2" },
                { id: "9", en: "9" },
                { id: "6", en: "6" },
                { id: "3", en: "3" },
              ],
              answer: 3,
              why: {
                id: "len pada dictionary menghitung jumlah pasangan key-value, bukan jumlah nilainya.",
                en: "len on a dictionary counts key-value pairs, not the sum of the values.",
              },
            },
            {
              q: {
                id: "data = {\"vlans\": [{\"id\": 10}, {\"id\": 20}]}. Ekspresi mana yang menghasilkan 20?",
                en: "data = {\"vlans\": [{\"id\": 10}, {\"id\": 20}]}. Which expression returns 20?",
              },
              options: [
                { id: "data[\"vlans\"][1][\"id\"]", en: "data[\"vlans\"][1][\"id\"]" },
                { id: "data[\"vlans\"][2][\"id\"]", en: "data[\"vlans\"][2][\"id\"]" },
                { id: "data[1][\"vlans\"][\"id\"]", en: "data[1][\"vlans\"][\"id\"]" },
                { id: "data[\"vlans\"][\"id\"][1]", en: "data[\"vlans\"][\"id\"][1]" },
              ],
              answer: 0,
              why: {
                id: "vlans adalah list dengan indeks mulai dari 0, jadi elemen kedua berada di indeks 1, lalu ambil key id.",
                en: "vlans is a list indexed from 0, so the second element is at index 1, and then you take the id key.",
              },
            },
            {
              q: { id: "Dokumen JSON mana yang valid?", en: "Which JSON document is valid?" },
              options: [
                { id: "{'name': 'R1', 'up': true}", en: "{'name': 'R1', 'up': true}" },
                { id: "{\"name\": \"R1\", \"up\": true}", en: "{\"name\": \"R1\", \"up\": true}" },
                { id: "{\"name\": \"R1\", \"up\": true,}", en: "{\"name\": \"R1\", \"up\": true,}" },
                { id: "{\"name\": \"R1\", \"up\": True}", en: "{\"name\": \"R1\", \"up\": True}" },
              ],
              answer: 1,
              why: {
                id: "JSON mewajibkan tanda kutip ganda, nilai true huruf kecil, dan tidak mengizinkan koma di akhir.",
                en: "JSON requires double quotes, lowercase true, and does not allow a trailing comma.",
              },
            },
            {
              q: {
                id: "Dalam YANG, unsur mana yang menyimpan satu nilai tunggal?",
                en: "In YANG, which element holds a single value?",
              },
              options: [
                { id: "list", en: "list" },
                { id: "leaf", en: "leaf" },
                { id: "container", en: "container" },
                { id: "module", en: "module" },
              ],
              answer: 1,
              why: {
                id: "leaf memiliki satu nilai dan tipe. container mengelompokkan node, dan list berisi beberapa entri yang dibedakan key.",
                en: "A leaf has one value and a type. A container groups nodes, and a list holds multiple entries identified by a key.",
              },
            },
            {
              q: {
                id: "Hubungan yang benar antara YANG dan NETCONF adalah?",
                en: "What is the correct relationship between YANG and NETCONF?",
              },
              options: [
                { id: "Keduanya format serialisasi data", en: "Both are data serialization formats" },
                { id: "YANG memodelkan data, NETCONF mengangkutnya", en: "YANG models the data, NETCONF transports it" },
                { id: "YANG menggantikan NETCONF", en: "YANG replaces NETCONF" },
                { id: "NETCONF memodelkan data, YANG mengangkutnya", en: "NETCONF models the data, YANG transports it" },
              ],
              answer: 1,
              why: {
                id: "YANG menentukan struktur, XML atau JSON menuliskan datanya, dan NETCONF atau RESTCONF mengirimkannya.",
                en: "YANG defines the structure, XML or JSON encodes the data, and NETCONF or RESTCONF carries it.",
              },
            },
            {
              q: {
                id: "EEM applet memiliki action 2.0, 9.0, dan 10.0. Urutan eksekusinya menurut label adalah?",
                en: "An EEM applet has actions 2.0, 9.0, and 10.0. In which label order do they run?",
              },
              options: [
                { id: "10.0, 2.0, 9.0", en: "10.0, 2.0, 9.0" },
                { id: "9.0, 2.0, 10.0", en: "9.0, 2.0, 10.0" },
                { id: "10.0, 9.0, 2.0", en: "10.0, 9.0, 2.0" },
                { id: "2.0, 9.0, 10.0", en: "2.0, 9.0, 10.0" },
              ],
              answer: 0,
              why: {
                id: "Label diurutkan secara alfanumerik sebagai teks, jadi 10.0 mendahului 2.0. Gunakan label sama panjang, misalnya 010, 020, 030.",
                en: "Labels sort alphanumerically as text, so 10.0 precedes 2.0. Use equal-length labels, such as 010, 020, 030.",
              },
            },
            {
              q: {
                id: "Alat mana yang agentless dan menjalankan playbook YAML lewat SSH?",
                en: "Which tool is agentless and runs YAML playbooks over SSH?",
              },
              options: [
                { id: "Ansible", en: "Ansible" },
                { id: "Puppet", en: "Puppet" },
                { id: "Chef", en: "Chef" },
                { id: "SaltStack minion", en: "SaltStack minion" },
              ],
              answer: 0,
              why: {
                id: "Ansible tidak memasang apa pun di perangkat. Chef dan Puppet secara tradisional memakai agent yang menarik konfigurasi.",
                en: "Ansible installs nothing on devices. Chef and Puppet traditionally use agents that pull configuration.",
              },
            },
            {
              q: {
                id: "API Catalyst Center: langkah pertama sebelum memanggil endpoint lain adalah?",
                en: "Catalyst Center API: what is the first step before calling other endpoints?",
              },
              options: [
                { id: "POST untuk mendapatkan token autentikasi", en: "POST to obtain an authentication token" },
                { id: "DELETE sesi lama", en: "DELETE the old session" },
                { id: "GET daftar perangkat", en: "GET the device list" },
                { id: "PUT konfigurasi NTP", en: "PUT the NTP configuration" },
              ],
              answer: 0,
              why: {
                id: "Token diperoleh dengan basic auth lalu dikirim di header X-Auth-Token pada setiap permintaan berikutnya.",
                en: "The token is obtained with basic auth and then sent in the X-Auth-Token header on each later request.",
              },
            },
            {
              q: {
                id: "Permintaan POST ke API mendapat balasan 201. Apa artinya?",
                en: "A POST request to an API returns 201. What does it mean?",
              },
              options: [
                { id: "Batas permintaan terlampaui", en: "The rate limit was exceeded" },
                { id: "Resource berhasil dibuat", en: "The resource was created" },
                { id: "Permintaan perlu dialihkan", en: "The request must be redirected" },
                { id: "Klien tidak punya izin", en: "The client lacks permission" },
              ],
              answer: 1,
              why: {
                id: "201 Created menandakan sukses. 3xx adalah pengalihan, 403 adalah tanpa izin, dan 429 adalah terlalu banyak permintaan.",
                en: "201 Created signals success. 3xx is redirection, 403 is forbidden, and 429 is too many requests.",
              },
            },
            {
              q: {
                id: "AI generatif menyarankan perintah IOS XE yang belum pernah Anda lihat. Langkah terbaik adalah?",
                en: "Generative AI suggests an IOS XE command you have never seen. What is the best next step?",
              },
              options: [
                { id: "Tanyakan lagi sampai jawabannya sama", en: "Ask again until the answer repeats" },
                { id: "Terapkan langsung di produksi saat malam hari", en: "Apply it in production at night" },
                { id: "Tambahkan ke semua perangkat lewat Ansible", en: "Push it to all devices with Ansible" },
                {
                  id: "Uji di lab dan cocokkan dengan dokumentasi Cisco",
                  en: "Test it in a lab and check the Cisco documentation",
                },
              ],
              answer: 3,
              why: {
                id: "Model bahasa bisa menghasilkan perintah yang tampak benar tetapi tidak ada. Jawaban yang konsisten bukan bukti kebenaran.",
                en: "Language models can produce commands that look right but do not exist. A consistent answer is not proof of correctness.",
              },
            },
            {
              q: {
                id: "Perintah mana yang membuat password lokal disimpan dengan hash paling kuat?",
                en: "Which command stores a local password with the strongest hash?",
              },
              options: [
                { id: "username admin password 0 Kunci", en: "username admin password 0 Kunci" },
                { id: "username admin secret 5 Kunci", en: "username admin secret 5 Kunci" },
                {
                  id: "username admin algorithm-type scrypt secret Kunci",
                  en: "username admin algorithm-type scrypt secret Kunci",
                },
                { id: "username admin password 7 Kunci", en: "username admin password 7 Kunci" },
              ],
              answer: 2,
              why: {
                id: "Scrypt menghasilkan type 9. Type 7 mudah dibalik, type 0 teks biasa, dan type 5 (MD5) sudah dianggap lemah.",
                en: "Scrypt produces type 9. Type 7 is easily reversed, type 0 is clear text, and type 5 (MD5) is now considered weak.",
              },
            },
          ],
        },
        {
          id: "ccnp-7",
          title: { id: "BGP: eBGP dan iBGP", en: "BGP: eBGP and iBGP" },
          summary: {
            id: "Cara kerja BGP, perbedaan eBGP dan iBGP, next-hop-self, route reflector, pemilihan jalur, dan troubleshooting sesi.",
            en: "How BGP works, eBGP versus iBGP, next-hop-self, route reflectors, path selection, and session troubleshooting.",
          },
          sections: [
            {
              title: { id: "Cara kerja BGP", en: "How BGP works" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**BGP** bertukar rute antar **autonomous system (AS)**, yaitu jaringan yang dikelola satu organisasi. BGP tidak mencari tetangga sendiri: setiap neighbor ditulis di konfigurasi, dan sesinya berjalan di atas **TCP port 179**. Setelah sesi naik, router mengirim semua rute terbaiknya, lalu hanya mengirim perubahan.",
                    en: "**BGP** exchanges routes between **autonomous systems (AS)**, networks run by one organization. BGP does not discover neighbors: each one is written in the configuration, and the session runs over **TCP port 179**. Once the session is up, a router sends all its best routes, then only changes.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Cakupan ujian: ENCOR v1.2 meminta eBGP antar neighbor yang terhubung langsung dan pemilihan best path. iBGP, route reflector, dan kebijakan lanjut masuk blueprint CCIE Enterprise.",
                    en: "Exam scope: ENCOR v1.2 asks for eBGP between directly connected neighbors and best path selection. iBGP, route reflectors, and advanced policy are on the CCIE Enterprise blueprint.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "State sesi BGP", en: "BGP session states" },
                  head: [
                    { id: "State", en: "State" },
                    { id: "Arti", en: "Meaning" },
                    { id: "Yang diperiksa", en: "What to check" },
                  ],
                  rows: [
                    [
                      { id: "Idle", en: "Idle" },
                      { id: "Sesi belum dimulai atau ditolak", en: "The session has not started or was refused" },
                      { id: "Rute ke neighbor, `shutdown`", en: "Route to the neighbor, `shutdown`" },
                    ],
                    [
                      { id: "Connect / Active", en: "Connect / Active" },
                      { id: "TCP 179 sedang dicoba", en: "TCP 179 is being attempted" },
                      { id: "ACL, IP neighbor, update-source", en: "ACLs, neighbor IP, update-source" },
                    ],
                    [
                      { id: "OpenSent / OpenConfirm", en: "OpenSent / OpenConfirm" },
                      { id: "TCP naik, parameter dicocokkan", en: "TCP is up, parameters are compared" },
                      { id: "Nomor AS, router ID ganda", en: "AS number, duplicate router ID" },
                    ],
                    [
                      { id: "Established", en: "Established" },
                      { id: "Rute dipertukarkan", en: "Routes are exchanged" },
                      { id: "Filter dan address family", en: "Filters and address families" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Empat pesan utamanya adalah **OPEN**, **UPDATE**, **KEEPALIVE**, dan **NOTIFICATION**. Default Cisco: keepalive 60 detik dan hold time 180 detik. Jika kedua sisi berbeda, hold time yang lebih kecil dipakai.",
                    en: "The four main messages are **OPEN**, **UPDATE**, **KEEPALIVE**, and **NOTIFICATION**. Cisco defaults are a 60-second keepalive and a 180-second hold time. If the two sides differ, the lower hold time is used.",
                  },
                },
              ],
            },
            {
              title: { id: "Perbedaan eBGP dan iBGP", en: "eBGP versus iBGP" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Jenis sesi ditentukan oleh nomor AS. Jika `remote-as` berbeda dari AS sendiri, sesinya **eBGP**. Jika sama, sesinya **iBGP**. Perintahnya sama, tetapi perilakunya berbeda.",
                    en: "The AS number decides the session type. If `remote-as` differs from the local AS, the session is **eBGP**. If it matches, the session is **iBGP**. The commands are the same, but the behavior is not.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "eBGP dan iBGP di Cisco IOS XE", en: "eBGP and iBGP in Cisco IOS XE" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "eBGP", en: "eBGP" },
                    { id: "iBGP", en: "iBGP" },
                  ],
                  rows: [
                    [
                      { id: "Hubungan AS", en: "AS relationship" },
                      { id: "AS berbeda", en: "Different AS" },
                      { id: "AS sama", en: "Same AS" },
                    ],
                    [
                      { id: "Administrative distance", en: "Administrative distance" },
                      { id: "20", en: "20" },
                      { id: "200", en: "200" },
                    ],
                    [
                      { id: "TTL default", en: "Default TTL" },
                      { id: "1 (terhubung langsung)", en: "1 (directly connected)" },
                      { id: "255", en: "255" },
                    ],
                    [
                      { id: "Alamat yang umum dipakai", en: "Usual peering address" },
                      { id: "IP interface", en: "Interface IP" },
                      { id: "Loopback", en: "Loopback" },
                    ],
                    [
                      { id: "Next hop saat mengiklankan", en: "Next hop when advertising" },
                      { id: "Diganti ke alamat sendiri", en: "Changed to its own address" },
                      { id: "Tidak diubah", en: "Unchanged" },
                    ],
                    [
                      { id: "AS path", en: "AS path" },
                      { id: "AS sendiri ditambahkan", en: "Local AS is prepended" },
                      { id: "Tidak diubah", en: "Unchanged" },
                    ],
                    [
                      { id: "Local preference", en: "Local preference" },
                      { id: "Tidak dikirim", en: "Not sent" },
                      { id: "Dikirim", en: "Sent" },
                    ],
                    [
                      { id: "Pencegahan loop", en: "Loop prevention" },
                      { id: "Tolak rute yang memuat AS sendiri", en: "Reject routes containing the local AS" },
                      { id: "Rute iBGP tidak diteruskan ke iBGP lain", en: "iBGP routes are not passed to other iBGP peers" },
                    ],
                  ],
                },
              ],
            },
            {
              title: { id: "Konfigurasi eBGP", en: "Configuring eBGP" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "eBGP biasanya dibuat ke ISP memakai IP interface yang terhubung langsung. Perintah `network` hanya mengiklankan prefix yang **persis sama** (network dan mask) dengan yang ada di routing table.",
                    en: "eBGP is usually built to an ISP over the directly connected interface IP. The `network` command advertises a prefix only if the **exact** network and mask exist in the routing table.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "eBGP ke ISP dengan filter keluar", en: "eBGP to an ISP with an outbound filter" },
                  code: [
                    "R1(config)# ip route 192.0.2.0 255.255.255.0 Null0",
                    "R1(config)# ip prefix-list OUR-NETS seq 5 permit 192.0.2.0/24",
                    "R1(config)# router bgp 65001",
                    "R1(config-router)# bgp router-id 10.255.1.1",
                    "R1(config-router)# neighbor 203.0.113.1 remote-as 65010",
                    "R1(config-router)# neighbor 203.0.113.1 description ISP1",
                    "R1(config-router)# address-family ipv4",
                    "R1(config-router-af)# network 192.0.2.0 mask 255.255.255.0",
                    "R1(config-router-af)# neighbor 203.0.113.1 activate",
                    "R1(config-router-af)# neighbor 203.0.113.1 prefix-list OUR-NETS out",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Filter keluar itu penting. Tanpa filter, rute dari ISP1 ikut dikirim ke ISP2, sehingga jaringan Anda bisa menjadi **transit** bagi trafik internet.",
                    en: "The outbound filter matters. Without it, routes from ISP1 are also sent to ISP2, and your network can become **transit** for internet traffic.",
                  },
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "eBGP antar loopback butuh `ebgp-multihop 2` (atau `disable-connected-check` jika terhubung langsung), `update-source`, dan rute ke loopback lawan.",
                      en: "eBGP between loopbacks needs `ebgp-multihop 2` (or `disable-connected-check` when directly connected), `update-source`, and a route to the peer loopback.",
                    },
                    {
                      id: "`neighbor ... password` mengaktifkan autentikasi MD5 untuk sesi TCP.",
                      en: "`neighbor ... password` turns on MD5 authentication for the TCP session.",
                    },
                    {
                      id: "`neighbor ... ttl-security hops 1` menolak paket yang datang dari router yang lebih jauh. Jangan digabung dengan `ebgp-multihop`.",
                      en: "`neighbor ... ttl-security hops 1` rejects packets from routers farther away. Do not combine it with `ebgp-multihop`.",
                    },
                  ],
                },
              ],
            },
            {
              title: { id: "Konfigurasi iBGP", en: "Configuring iBGP" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "iBGP membawa rute eksternal ke router lain di dalam AS. Sesi dibuat antar **loopback** agar tetap hidup selama masih ada satu jalur, sehingga dibutuhkan **IGP** (misalnya OSPF) untuk menjangkau loopback itu.",
                    en: "iBGP carries external routes to the other routers inside the AS. Sessions run between **loopbacks** so they survive as long as one path remains, which means an **IGP** such as OSPF must provide reachability to those loopbacks.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "iBGP antar loopback dengan next-hop-self", en: "iBGP between loopbacks with next-hop-self" },
                  code: [
                    "R1(config)# router bgp 65001",
                    "R1(config-router)# neighbor 10.255.1.2 remote-as 65001",
                    "R1(config-router)# neighbor 10.255.1.2 update-source Loopback0",
                    "R1(config-router)# address-family ipv4",
                    "R1(config-router-af)# neighbor 10.255.1.2 activate",
                    "R1(config-router-af)# neighbor 10.255.1.2 next-hop-self",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "**Next-hop-self** mengatasi masalah iBGP yang paling sering. R1 menerima rute dari ISP dengan next hop 203.0.113.1, dan iBGP meneruskannya tanpa perubahan. Jika R2 tidak punya rute ke 203.0.113.1, rute itu dianggap **inaccessible** dan tidak dipakai. Dengan `next-hop-self`, next hop menjadi loopback R1.",
                    en: "**Next-hop-self** fixes the most common iBGP problem. R1 learns a route from the ISP with next hop 203.0.113.1, and iBGP passes it on unchanged. If R2 has no route to 203.0.113.1, the route is **inaccessible** and is not used. With `next-hop-self`, the next hop becomes R1's loopback.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Karena rute iBGP tidak diteruskan ke tetangga iBGP lain, semua router harus **full mesh**: n(n-1)/2 sesi. Sepuluh router berarti 45 sesi. **Route reflector (RR)** mengurangi jumlah itu: client cukup terhubung ke RR.",
                    en: "Because iBGP routes are not passed to other iBGP peers, all routers need a **full mesh**: n(n-1)/2 sessions. Ten routers means 45 sessions. A **route reflector (RR)** cuts that number: clients only peer with the RR.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "R2 sebagai route reflector dengan peer group", en: "R2 as a route reflector with a peer group" },
                  code: [
                    "R2(config)# router bgp 65001",
                    "R2(config-router)# neighbor IBGP peer-group",
                    "R2(config-router)# neighbor IBGP remote-as 65001",
                    "R2(config-router)# neighbor IBGP update-source Loopback0",
                    "R2(config-router)# neighbor 10.255.1.1 peer-group IBGP",
                    "R2(config-router)# neighbor 10.255.1.3 peer-group IBGP",
                    "R2(config-router)# address-family ipv4",
                    "R2(config-router-af)# neighbor IBGP route-reflector-client",
                    "R2(config-router-af)# neighbor 10.255.1.1 activate",
                    "R2(config-router-af)# neighbor 10.255.1.3 activate",
                  ].join('\n'),
                },
                {
                  type: "table",
                  caption: { id: "Ke mana route reflector meneruskan rute", en: "Where a route reflector sends routes" },
                  head: [
                    { id: "Rute diterima dari", en: "Route learned from" },
                    { id: "Diteruskan ke", en: "Sent to" },
                  ],
                  rows: [
                    [
                      { id: "eBGP", en: "eBGP" },
                      { id: "Semua client, non-client, dan eBGP lain", en: "All clients, non-clients, and other eBGP peers" },
                    ],
                    [
                      { id: "iBGP client", en: "iBGP client" },
                      { id: "Client lain, non-client, dan eBGP", en: "Other clients, non-clients, and eBGP peers" },
                    ],
                    [
                      { id: "iBGP non-client", en: "iBGP non-client" },
                      { id: "Client dan eBGP saja", en: "Clients and eBGP peers only" },
                    ],
                  ],
                },
              ],
            },
            {
              title: { id: "Memilih jalur", en: "Choosing the path" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Sebelum dibandingkan, sebuah jalur harus valid: next hop-nya terjangkau dan AS path-nya tidak memuat AS sendiri. Setelah itu router membandingkan atribut satu per satu dan berhenti di perbedaan pertama.",
                    en: "Before it is compared, a path must be valid: its next hop is reachable and its AS path does not contain the local AS. The router then compares attributes one by one and stops at the first difference.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Urutan best path di Cisco", en: "Cisco best path order" },
                  head: [
                    { id: "Urutan", en: "Order" },
                    { id: "Atribut", en: "Attribute" },
                    { id: "Yang menang", en: "Winner" },
                  ],
                  rows: [
                    [
                      { id: "1", en: "1" },
                      { id: "Weight (lokal di router)", en: "Weight (local to the router)" },
                      { id: "Tertinggi", en: "Highest" },
                    ],
                    [
                      { id: "2", en: "2" },
                      { id: "Local preference (satu AS)", en: "Local preference (AS-wide)" },
                      { id: "Tertinggi, default 100", en: "Highest, default 100" },
                    ],
                    [
                      { id: "3", en: "3" },
                      { id: "Dibuat sendiri", en: "Locally originated" },
                      { id: "Rute lokal", en: "The local route" },
                    ],
                    [
                      { id: "4", en: "4" },
                      { id: "AS path", en: "AS path" },
                      { id: "Terpendek", en: "Shortest" },
                    ],
                    [
                      { id: "5", en: "5" },
                      { id: "Origin", en: "Origin" },
                      { id: "IGP, lalu EGP, lalu incomplete", en: "IGP, then EGP, then incomplete" },
                    ],
                    [
                      { id: "6", en: "6" },
                      { id: "MED", en: "MED" },
                      { id: "Terendah, dari AS tetangga yang sama", en: "Lowest, from the same neighboring AS" },
                    ],
                    [
                      { id: "7", en: "7" },
                      { id: "Jenis sesi", en: "Session type" },
                      { id: "eBGP di atas iBGP", en: "eBGP over iBGP" },
                    ],
                    [
                      { id: "8", en: "8" },
                      { id: "Metric IGP ke next hop", en: "IGP metric to the next hop" },
                      { id: "Terendah", en: "Lowest" },
                    ],
                    [
                      { id: "9", en: "9" },
                      { id: "Penentu akhir", en: "Final tie-breakers" },
                      {
                        id: "eBGP tertua, router ID terendah, IP neighbor terendah",
                        en: "Oldest eBGP, lowest router ID, lowest neighbor IP",
                      },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Untuk trafik **keluar**, atur **local preference** pada rute masuk. Untuk trafik **masuk**, pakai **AS path prepend**, **MED**, atau community dari ISP pada rute keluar. ISP tetap bisa mengabaikan permintaan itu.",
                    en: "For **outbound** traffic, set **local preference** on inbound routes. For **inbound** traffic, use **AS path prepending**, **MED**, or ISP communities on outbound routes. The ISP can still ignore that request.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Setelah kebijakan diubah, jalankan `clear ip bgp * soft`. Perintah itu menerapkan kebijakan baru tanpa memutus sesi. `clear ip bgp *` tanpa `soft` memutus semua sesi.",
                    en: "After changing policy, run `clear ip bgp * soft`. It applies the new policy without dropping sessions. `clear ip bgp *` without `soft` resets every session.",
                  },
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show ip bgp summary",
              note: {
                id: "Status semua neighbor. Angka di State/PfxRcd berarti Established.",
                en: "Status of all neighbors. A number in State/PfxRcd means Established.",
              },
            },
            {
              cmd: "show ip bgp",
              note: {
                id: "Tabel BGP. Tanda `*` valid, `>` terbaik, `i` di depan berarti dari iBGP.",
                en: "The BGP table. `*` is valid, `>` is best, and a leading `i` means learned through iBGP.",
              },
            },
            {
              cmd: "show ip bgp 198.18.0.0",
              note: {
                id: "Semua jalur ke satu prefix beserta next hop, local preference, dan alasan terpilih.",
                en: "All paths to one prefix with next hop, local preference, and which is best.",
              },
            },
            {
              cmd: "show ip bgp neighbors 203.0.113.1",
              note: {
                id: "Timer, kemampuan, alasan reset terakhir, dan sumber koneksi TCP.",
                en: "Timers, capabilities, last reset reason, and the TCP connection source.",
              },
            },
            {
              cmd: "show ip bgp neighbors 203.0.113.1 advertised-routes",
              note: { id: "Rute yang benar-benar dikirim ke neighbor.", en: "Routes actually sent to the neighbor." },
            },
            {
              cmd: "show ip route bgp",
              note: {
                id: "Rute BGP di routing table. [20/0] berarti eBGP, [200/0] berarti iBGP.",
                en: "BGP routes in the routing table. [20/0] means eBGP, [200/0] means iBGP.",
              },
            },
            {
              cmd: "show ip bgp rib-failure",
              note: {
                id: "Rute terbaik BGP yang kalah dari sumber lain dengan AD lebih rendah.",
                en: "Best BGP routes that lost to a source with a lower AD.",
              },
            },
          ],
          takeaways: [
            {
              id: "AS berbeda berarti eBGP (AD 20); AS sama berarti iBGP (AD 200).",
              en: "Different AS means eBGP (AD 20); same AS means iBGP (AD 200).",
            },
            {
              id: "iBGP tidak mengubah next hop, jadi pakai `next-hop-self` di router tepi.",
              en: "iBGP does not change the next hop, so use `next-hop-self` on edge routers.",
            },
            {
              id: "Rute iBGP tidak diteruskan ke iBGP lain. Solusinya full mesh atau route reflector.",
              en: "iBGP routes are not passed to other iBGP peers. Use a full mesh or a route reflector.",
            },
            {
              id: "Sesi iBGP antar loopback butuh IGP dan `update-source`.",
              en: "iBGP sessions between loopbacks need an IGP and `update-source`.",
            },
            {
              id: "Selalu pasang filter keluar ke ISP agar jaringan Anda tidak menjadi transit.",
              en: "Always filter outbound toward ISPs so your network does not become transit.",
            },
          ],
          lab: {
            title: {
              id: "eBGP ke dua ISP dan iBGP dengan route reflector",
              en: "eBGP to two ISPs and iBGP with a route reflector",
            },
            goal: {
              id: "R1 dan R3 memakai eBGP ke ISP masing-masing. Di dalam AS 65001, keduanya memakai iBGP ke R2 yang menjadi route reflector. Kedua ISP mengiklankan 198.18.0.0/16, dan local preference 200 di R1 membuat seluruh AS keluar lewat ISP1.",
              en: "R1 and R3 each use eBGP to their own ISP. Inside AS 65001, both use iBGP to R2, the route reflector. Both ISPs advertise 198.18.0.0/16, and local preference 200 on R1 makes the whole AS leave through ISP1.",
            },
            topology: {
              height: 360,
              nodes: [
                {
                  name: "ISP1",
                  type: "cloud",
                  x: 130,
                  y: 300,
                  notes: ["AS 65010"],
                },
                {
                  name: "ISP2",
                  type: "cloud",
                  x: 670,
                  y: 300,
                  notes: ["AS 65020"],
                },
                {
                  name: "R1",
                  type: "router",
                  x: 130,
                  y: 100,
                  notes: ["Lo0: 10.255.1.1", "Local pref 200"],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 400,
                  y: 100,
                  notes: ["Lo0: 10.255.1.2", "Route reflector"],
                },
                {
                  name: "R3",
                  type: "router",
                  x: 670,
                  y: 100,
                  notes: ["Lo0: 10.255.1.3", "Local pref 100"],
                },
              ],
              links: [
                {
                  a: "ISP1",
                  b: "R1",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "203.0.113.0/30",
                },
                {
                  a: "ISP2",
                  b: "R3",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "198.51.100.0/30",
                },
                {
                  a: "R1",
                  b: "R2",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                  net: "10.0.12.0/30",
                },
                {
                  a: "R2",
                  b: "R3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/1",
                  net: "10.0.23.0/30",
                },
              ],
              zones: [
                {
                  x: 20,
                  y: 10,
                  w: 760,
                  h: 170,
                  label: { id: "AS 65001: iBGP + OSPF area 0", en: "AS 65001: iBGP + OSPF area 0" },
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.1.1 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To ISP1, AS 65010",
                  " ip address 203.0.113.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R2",
                  " ip address 10.0.12.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.1.1",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  "!",
                  "ip prefix-list OUR-NETS seq 5 permit 192.0.2.0/24",
                  "!",
                  "route-map FROM-ISP1 permit 10",
                  " set local-preference 200",
                  "!",
                  "router bgp 65001",
                  " bgp router-id 10.255.1.1",
                  " bgp log-neighbor-changes",
                  " neighbor 203.0.113.1 remote-as 65010",
                  " neighbor 203.0.113.1 description ISP1",
                  " neighbor 10.255.1.2 remote-as 65001",
                  " neighbor 10.255.1.2 update-source Loopback0",
                  " !",
                  " address-family ipv4",
                  "  neighbor 203.0.113.1 activate",
                  "  neighbor 203.0.113.1 prefix-list OUR-NETS out",
                  "  neighbor 203.0.113.1 route-map FROM-ISP1 in",
                  "  neighbor 10.255.1.2 activate",
                  "  neighbor 10.255.1.2 next-hop-self",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.1.2 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 10.0.12.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3",
                  " ip address 10.0.23.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.1.2",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  "!",
                  "interface Loopback10",
                  " description Public LAN",
                  " ip address 192.0.2.1 255.255.255.0",
                  "!",
                  "router bgp 65001",
                  " bgp router-id 10.255.1.2",
                  " neighbor IBGP peer-group",
                  " neighbor IBGP remote-as 65001",
                  " neighbor IBGP update-source Loopback0",
                  " neighbor 10.255.1.1 peer-group IBGP",
                  " neighbor 10.255.1.3 peer-group IBGP",
                  " !",
                  " address-family ipv4",
                  "  network 192.0.2.0 mask 255.255.255.0",
                  "  neighbor IBGP route-reflector-client",
                  "  neighbor 10.255.1.1 activate",
                  "  neighbor 10.255.1.3 activate",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "R3",
                code: [
                  "hostname R3",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.1.3 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To ISP2, AS 65020",
                  " ip address 198.51.100.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R2",
                  " ip address 10.0.23.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.1.3",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  "!",
                  "ip prefix-list OUR-NETS seq 5 permit 192.0.2.0/24",
                  "!",
                  "router bgp 65001",
                  " bgp router-id 10.255.1.3",
                  " bgp log-neighbor-changes",
                  " neighbor 198.51.100.1 remote-as 65020",
                  " neighbor 198.51.100.1 description ISP2",
                  " neighbor 10.255.1.2 remote-as 65001",
                  " neighbor 10.255.1.2 update-source Loopback0",
                  " !",
                  " address-family ipv4",
                  "  neighbor 198.51.100.1 activate",
                  "  neighbor 198.51.100.1 prefix-list OUR-NETS out",
                  "  neighbor 10.255.1.2 activate",
                  "  neighbor 10.255.1.2 next-hop-self",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "ISP1",
                code: [
                  "hostname ISP1",
                  "!",
                  "interface Loopback100",
                  " description Internet test prefix",
                  " ip address 198.18.0.1 255.255.0.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To AS 65001",
                  " ip address 203.0.113.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router bgp 65010",
                  " neighbor 203.0.113.2 remote-as 65001",
                  " !",
                  " address-family ipv4",
                  "  network 198.18.0.0 mask 255.255.0.0",
                  "  neighbor 203.0.113.2 activate",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "ISP2",
                code: [
                  "hostname ISP2",
                  "!",
                  "interface Loopback100",
                  " description Internet test prefix",
                  " ip address 198.18.0.2 255.255.0.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To AS 65001",
                  " ip address 198.51.100.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router bgp 65020",
                  " neighbor 198.51.100.2 remote-as 65001",
                  " !",
                  " address-family ipv4",
                  "  network 198.18.0.0 mask 255.255.0.0",
                  "  neighbor 198.51.100.2 activate",
                  " exit-address-family",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show ip bgp summary` di R2 menampilkan dua sesi iBGP dengan angka di kolom State/PfxRcd.",
                en: "`show ip bgp summary` on R2 shows two iBGP sessions with a number in State/PfxRcd.",
              },
              {
                id: "`show ip bgp 198.18.0.0` di R3 memilih jalur iBGP dengan next hop 10.255.1.1 dan local preference 200, bukan jalur eBGP dari ISP2.",
                en: "`show ip bgp 198.18.0.0` on R3 picks the iBGP path with next hop 10.255.1.1 and local preference 200, not the eBGP path from ISP2.",
              },
              {
                id: "Dari R2, `ping 198.18.0.1 source 192.0.2.1` berhasil lewat ISP1.",
                en: "From R2, `ping 198.18.0.1 source 192.0.2.1` succeeds through ISP1.",
              },
              {
                id: "Hapus `next-hop-self` di R1 lalu jalankan `clear ip bgp * soft`. Di R2, jalur dari R1 menjadi inaccessible dan trafik pindah ke R3. Pasang kembali setelahnya.",
                en: "Remove `next-hop-self` on R1 and run `clear ip bgp * soft`. On R2, the path from R1 becomes inaccessible and traffic moves to R3. Put it back afterwards.",
              },
              {
                id: "Matikan Gi0/0/0 di R1. 198.18.0.0/16 di R2 harus berpindah ke next hop 10.255.1.3.",
                en: "Shut down Gi0/0/0 on R1. On R2, 198.18.0.0/16 should move to next hop 10.255.1.3.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Router di AS 65001 memakai `neighbor 10.1.1.2 remote-as 65001`. Jenis sesi apa yang terbentuk?",
                en: "A router in AS 65001 uses `neighbor 10.1.1.2 remote-as 65001`. What type of session forms?",
              },
              options: [
                { id: "eBGP multihop", en: "eBGP multihop" },
                { id: "Confederation eBGP", en: "Confederation eBGP" },
                { id: "eBGP", en: "eBGP" },
                { id: "iBGP", en: "iBGP" },
              ],
              answer: 3,
              why: {
                id: "Nomor AS lawan sama dengan AS lokal, jadi sesinya iBGP. Alamat IP dan jarak hop tidak menentukan jenis sesi.",
                en: "The remote AS matches the local AS, so the session is iBGP. IP addresses and hop count do not decide the session type.",
              },
            },
            {
              q: {
                id: "Berapa administrative distance default untuk rute eBGP dan iBGP di Cisco IOS XE?",
                en: "What are the default administrative distances for eBGP and iBGP routes in Cisco IOS XE?",
              },
              options: [
                { id: "eBGP 90 dan iBGP 170", en: "eBGP 90 and iBGP 170" },
                { id: "eBGP 110 dan iBGP 115", en: "eBGP 110 and iBGP 115" },
                { id: "eBGP 20 dan iBGP 200", en: "eBGP 20 and iBGP 200" },
                { id: "eBGP 200 dan iBGP 20", en: "eBGP 200 and iBGP 20" },
              ],
              answer: 2,
              why: {
                id: "AD 200 membuat rute IGP lebih disukai daripada iBGP di dalam AS, sedangkan rute eBGP lebih disukai daripada IGP.",
                en: "AD 200 makes IGP routes preferred over iBGP inside the AS, while eBGP routes are preferred over the IGP.",
              },
            },
            {
              q: {
                id: "R1, R2, dan R3 berada di satu AS. R1 terhubung iBGP ke R2, dan R2 ke R3, tanpa route reflector. Mengapa R3 tidak menerima rute dari R1?",
                en: "R1, R2, and R3 share one AS. R1 has iBGP to R2, and R2 to R3, with no route reflector. Why does R3 not receive R1's routes?",
              },
              options: [
                { id: "iBGP hanya bisa membawa default route", en: "iBGP can carry only a default route" },
                {
                  id: "R2 tidak meneruskan rute iBGP ke tetangga iBGP lain",
                  en: "R2 does not pass iBGP routes to another iBGP neighbor",
                },
                { id: "R3 menolak AS path yang memuat AS-nya sendiri", en: "R3 rejects an AS path that contains its own AS" },
                { id: "TTL sesi iBGP habis di R2", en: "The iBGP session TTL expires at R2" },
              ],
              answer: 1,
              why: {
                id: "Aturan ini mencegah loop, karena AS path tidak berubah di dalam AS. Tambahkan sesi R1-R3 atau jadikan R2 route reflector.",
                en: "This rule prevents loops, because the AS path does not change inside an AS. Add an R1-R3 session or make R2 a route reflector.",
              },
            },
            {
              q: {
                id: "Berapa sesi iBGP yang dibutuhkan untuk full mesh 8 router?",
                en: "How many iBGP sessions does a full mesh of 8 routers need?",
              },
              options: [
                { id: "16", en: "16" },
                { id: "28", en: "28" },
                { id: "56", en: "56" },
                { id: "64", en: "64" },
              ],
              answer: 1,
              why: {
                id: "Rumusnya n(n-1)/2, jadi 8 x 7 / 2 = 28. Dengan satu route reflector, cukup 7 sesi.",
                en: "The formula is n(n-1)/2, so 8 x 7 / 2 = 28. With one route reflector, 7 sessions are enough.",
              },
            },
            {
              q: {
                id: "Mengapa sesi iBGP biasanya dibuat antar loopback, bukan antar IP interface?",
                en: "Why are iBGP sessions usually built between loopbacks instead of interface IPs?",
              },
              options: [
                { id: "iBGP tidak bisa berjalan di interface fisik", en: "iBGP cannot run on physical interfaces" },
                {
                  id: "Sesi tetap hidup jika satu link putus dan ada jalur lain",
                  en: "The session survives a link failure if another path exists",
                },
                { id: "Loopback membuat AD iBGP menjadi 20", en: "Loopbacks change the iBGP AD to 20" },
                {
                  id: "Loopback punya bandwidth lebih besar daripada semua interface fisik",
                  en: "Loopbacks have more bandwidth than any physical interface",
                },
              ],
              answer: 1,
              why: {
                id: "Loopback tidak pernah down selama router hidup. IGP mencari jalur lain ke loopback itu saat sebuah link putus.",
                en: "A loopback stays up as long as the router runs. The IGP finds another path to it when a link fails.",
              },
            },
            {
              q: {
                id: "Sesi iBGP antar loopback tetap di state Active, padahal ping antar loopback berhasil. Apa yang paling mungkin terlewat?",
                en: "An iBGP session between loopbacks stays Active, although pings between the loopbacks work. What was most likely missed?",
              },
              options: [
                { id: "`neighbor ... route-reflector-client`", en: "`neighbor ... route-reflector-client`" },
                { id: "`neighbor ... ebgp-multihop 2`", en: "`neighbor ... ebgp-multihop 2`" },
                { id: "`neighbor ... next-hop-self`", en: "`neighbor ... next-hop-self`" },
                { id: "`neighbor ... update-source Loopback0`", en: "`neighbor ... update-source Loopback0`" },
              ],
              answer: 3,
              why: {
                id: "Tanpa update-source, paket TCP memakai IP interface keluar. Router lawan menolaknya karena alamat itu bukan neighbor yang dikonfigurasi.",
                en: "Without update-source, TCP packets use the outgoing interface IP. The peer refuses them because that address is not a configured neighbor.",
              },
            },
            {
              q: {
                id: "Apa yang terjadi pada atribut next hop saat router tepi meneruskan rute eBGP ke tetangga iBGP secara default?",
                en: "What happens to the next hop by default when an edge router passes an eBGP route to an iBGP neighbor?",
              },
              options: [
                { id: "Tetap memakai IP neighbor eBGP", en: "It stays the eBGP neighbor's IP" },
                { id: "Diganti dengan IP loopback milik router tepi", en: "It changes to the edge router's loopback IP" },
                { id: "Diganti dengan IP route reflector", en: "It changes to the route reflector's IP" },
                { id: "Dihapus dari pesan UPDATE", en: "It is removed from the UPDATE message" },
              ],
              answer: 0,
              why: {
                id: "Itu sebabnya router internal butuh rute ke subnet ISP, atau router tepi memakai next-hop-self.",
                en: "That is why internal routers need a route to the ISP subnet, or the edge router uses next-hop-self.",
              },
            },
            {
              q: {
                id: "Perintah `network 192.0.2.0 mask 255.255.255.0` sudah ada, tetapi prefix tidak muncul di tabel BGP. Apa penyebab paling mungkin?",
                en: "`network 192.0.2.0 mask 255.255.255.0` is configured, but the prefix is not in the BGP table. What is the most likely cause?",
              },
              options: [
                { id: "Local preference masih bernilai 100", en: "Local preference is still 100" },
                { id: "Neighbor belum dikonfigurasi dengan MD5", en: "The neighbor has no MD5 password" },
                { id: "Prefix 192.0.2.0/24 tidak ada di routing table", en: "192.0.2.0/24 is not in the routing table" },
                {
                  id: "BGP belum diaktifkan di interface dengan subnet 192.0.2.0/24",
                  en: "BGP is not enabled on the interface with subnet 192.0.2.0/24",
                },
              ],
              answer: 2,
              why: {
                id: "Network dan mask harus sama persis dengan entri di routing table. Rute statis ke Null0 sering dipakai agar prefix selalu ada.",
                en: "The network and mask must match a routing table entry exactly. A static route to Null0 is often used to keep the prefix present.",
              },
            },
            {
              q: {
                id: "Bagaimana eBGP mencegah routing loop antar AS?",
                en: "How does eBGP prevent routing loops between autonomous systems?",
              },
              options: [
                {
                  id: "Router menolak rute yang memuat nomor AS-nya sendiri",
                  en: "A router rejects routes that contain its own AS number",
                },
                { id: "Router memblokir port dengan spanning tree", en: "A router blocks ports with spanning tree" },
                { id: "Router menghitung ulang pohon SPF", en: "A router recalculates the SPF tree" },
                { id: "Router menurunkan TTL prefix di setiap AS", en: "A router lowers the prefix TTL at each AS" },
              ],
              answer: 0,
              why: {
                id: "Setiap AS menambahkan nomornya ke AS path. Jika nomor sendiri terlihat, rute itu sudah pernah melewati AS ini.",
                en: "Each AS adds its number to the AS path. Seeing your own number means the route already passed through your AS.",
              },
            },
            {
              q: {
                id: "R1 memakai hold time 180 detik dan R2 memakai 30 detik. Berapa hold time yang dipakai sesi mereka?",
                en: "R1 uses a 180-second hold time and R2 uses 30 seconds. Which hold time does their session use?",
              },
              options: [
                { id: "105 detik", en: "105 seconds" },
                { id: "Sesi ditolak karena berbeda", en: "The session is refused because they differ" },
                { id: "30 detik", en: "30 seconds" },
                { id: "180 detik", en: "180 seconds" },
              ],
              answer: 2,
              why: {
                id: "Hold time dinegosiasikan di pesan OPEN dan nilai terkecil dipakai. Berbeda dengan OSPF, timer BGP tidak harus sama.",
                en: "Hold time is negotiated in the OPEN message and the lowest value is used. Unlike OSPF, BGP timers do not have to match.",
              },
            },
            {
              q: {
                id: "Atribut mana yang dikirim ke tetangga iBGP tetapi tidak ke tetangga eBGP?",
                en: "Which attribute is sent to iBGP neighbors but not to eBGP neighbors?",
              },
              options: [
                { id: "Next hop", en: "Next hop" },
                { id: "Local preference", en: "Local preference" },
                { id: "AS path", en: "AS path" },
                { id: "Origin", en: "Origin" },
              ],
              answer: 1,
              why: {
                id: "Local preference berlaku di dalam satu AS. Weight bahkan tidak dikirim ke router mana pun.",
                en: "Local preference applies inside one AS. Weight is not sent to any router at all.",
              },
            },
            {
              q: {
                id: "Rute BGP diterima dari iBGP dengan local preference 200 dan dari eBGP dengan local preference 100. Weight keduanya 0. Mana yang dipilih?",
                en: "A BGP route arrives through iBGP with local preference 200 and through eBGP with local preference 100. Both have weight 0. Which is chosen?",
              },
              options: [
                {
                  id: "Jalur eBGP, karena eBGP selalu menang atas iBGP",
                  en: "The eBGP path, because eBGP always beats iBGP",
                },
                { id: "Keduanya, dengan load balancing", en: "Both, with load balancing" },
                { id: "Jalur eBGP, karena AD-nya 20", en: "The eBGP path, because its AD is 20" },
                {
                  id: "Jalur iBGP, karena local preference diperiksa lebih dulu",
                  en: "The iBGP path, because local preference is checked first",
                },
              ],
              answer: 3,
              why: {
                id: "Aturan eBGP di atas iBGP baru diperiksa di langkah ketujuh. AD hanya membandingkan sumber rute yang berbeda di routing table.",
                en: "The eBGP-over-iBGP rule is only the seventh step. AD compares different route sources in the routing table, not paths within BGP.",
              },
            },
            {
              q: {
                id: "Perusahaan dengan dua ISP tidak memasang filter keluar. Risiko apa yang muncul?",
                en: "A company with two ISPs has no outbound filter. What is the risk?",
              },
              options: [
                {
                  id: "Jaringannya menjadi transit antara kedua ISP",
                  en: "Its network becomes transit between the two ISPs",
                },
                { id: "Default route tidak bisa diterima", en: "It can no longer receive a default route" },
                { id: "Kedua ISP memakai nomor AS yang sama", en: "Both ISPs end up with the same AS number" },
                { id: "Sesi iBGP berubah menjadi eBGP", en: "Its iBGP sessions turn into eBGP" },
              ],
              answer: 0,
              why: {
                id: "Secara default, rute dari satu eBGP neighbor diteruskan ke eBGP neighbor lain. Izinkan prefix milik sendiri saja.",
                en: "By default, routes from one eBGP neighbor are passed to another. Permit only your own prefixes.",
              },
            },
            {
              q: {
                id: "Route reflector menerima rute dari iBGP **non-client**. Ke mana rute itu diteruskan?",
                en: "A route reflector receives a route from an iBGP **non-client**. Where does it send the route?",
              },
              options: [
                { id: "Tidak diteruskan ke mana pun", en: "Nowhere" },
                { id: "Ke semua client dan non-client", en: "To all clients and non-clients" },
                { id: "Ke client dan neighbor eBGP", en: "To clients and eBGP neighbors" },
                { id: "Ke non-client lain saja", en: "Only to other non-clients" },
              ],
              answer: 2,
              why: {
                id: "Antar non-client tetap berlaku aturan iBGP biasa, sehingga non-client harus full mesh.",
                en: "Normal iBGP rules still apply between non-clients, so non-clients need a full mesh.",
              },
            },
            {
              q: {
                id: "Apa arti `[200/0]` pada rute dengan kode B di `show ip route`?",
                en: "What does `[200/0]` mean on a route with code B in `show ip route`?",
              },
              options: [
                { id: "Rute iBGP dengan MED 0", en: "An iBGP route with MED 0" },
                { id: "Rute eBGP dengan weight 200", en: "An eBGP route with weight 200" },
                { id: "Rute dengan local preference 200", en: "A route with local preference 200" },
                { id: "Rute BGP yang sudah melewati 200 AS", en: "A BGP route that crossed 200 autonomous systems" },
              ],
              answer: 0,
              why: {
                id: "Angka pertama adalah administrative distance dan angka kedua adalah metric. Untuk BGP, metric diambil dari MED.",
                en: "The first number is the administrative distance and the second is the metric. For BGP, the metric comes from the MED.",
              },
            },
            {
              q: {
                id: "Anda mengubah route-map masuk untuk satu ISP. Perintah mana yang menerapkannya tanpa memutus sesi?",
                en: "You change the inbound route-map for one ISP. Which command applies it without dropping the session?",
              },
              options: [
                { id: "`clear ip bgp 203.0.113.1`", en: "`clear ip bgp 203.0.113.1`" },
                { id: "`clear tcp statistics`", en: "`clear tcp statistics`" },
                { id: "`clear ip route *`", en: "`clear ip route *`" },
                { id: "`clear ip bgp 203.0.113.1 soft in`", en: "`clear ip bgp 203.0.113.1 soft in`" },
              ],
              answer: 3,
              why: {
                id: "Soft reset memakai route refresh untuk meminta ulang rute dari neighbor. Tanpa kata soft, sesi TCP diputus.",
                en: "A soft reset uses route refresh to ask the neighbor for its routes again. Without soft, the TCP session is torn down.",
              },
            },
            {
              q: {
                id: "Sesi eBGP berulang kali gagal dan log menampilkan NOTIFICATION \"peer in wrong AS\". Apa yang salah?",
                en: "An eBGP session keeps failing and the log shows the NOTIFICATION \"peer in wrong AS\". What is wrong?",
              },
              options: [
                {
                  id: "Nilai `remote-as` tidak sama dengan AS milik neighbor",
                  en: "The `remote-as` value does not match the neighbor's AS",
                },
                { id: "MED tidak dikirim oleh neighbor", en: "The neighbor does not send a MED" },
                { id: "Router ID kedua sisi berbeda", en: "The two router IDs differ" },
                { id: "ACL memblokir TCP port 179", en: "An ACL blocks TCP port 179" },
              ],
              answer: 0,
              why: {
                id: "Nomor AS diperiksa di pesan OPEN, setelah TCP naik. Jika ACL yang memblokir, pesan OPEN tidak akan pernah tiba.",
                en: "The AS number is checked in the OPEN message, after TCP is up. If an ACL were blocking, no OPEN would ever arrive.",
              },
            },
            {
              q: {
                id: "Mengapa AS yang memakai iBGP tetap membutuhkan IGP seperti OSPF?",
                en: "Why does an AS that uses iBGP still need an IGP such as OSPF?",
              },
              options: [
                { id: "Untuk memilih nomor AS", en: "To choose the AS number" },
                {
                  id: "Untuk membawa seluruh rute internet ke setiap router internal",
                  en: "To carry every internet route to each internal router",
                },
                { id: "Untuk mengenkripsi pesan UPDATE", en: "To encrypt UPDATE messages" },
                {
                  id: "Untuk menjangkau loopback neighbor dan next hop BGP",
                  en: "To reach neighbor loopbacks and BGP next hops",
                },
              ],
              answer: 3,
              why: {
                id: "IGP membawa sedikit rute internal, dan BGP membawa rute eksternal yang banyak. Next hop BGP dicari secara rekursif lewat IGP.",
                en: "The IGP carries a few internal routes and BGP carries the many external ones. BGP next hops are resolved recursively through the IGP.",
              },
            },
            {
              q: {
                id: "Mengapa `ttl-security hops 1` melindungi sesi eBGP?",
                en: "Why does `ttl-security hops 1` protect an eBGP session?",
              },
              options: [
                { id: "Neighbor wajib memakai sertifikat", en: "The neighbor must use a certificate" },
                {
                  id: "Paket dari router jauh tiba dengan TTL yang terlalu kecil",
                  en: "Packets from distant routers arrive with a TTL that is too low",
                },
                { id: "Port TCP 179 diganti secara acak", en: "TCP port 179 is changed at random" },
                {
                  id: "Isi semua pesan BGP menjadi terenkripsi dari ujung ke ujung",
                  en: "All BGP messages become encrypted from end to end",
                },
              ],
              answer: 1,
              why: {
                id: "Neighbor mengirim dengan TTL 255, dan router hanya menerima TTL minimal 254. Penyerang yang lebih jauh tidak bisa mencapai nilai itu.",
                en: "The neighbor sends with TTL 255, and the router accepts only 254 or higher. An attacker farther away cannot reach that value.",
              },
            },
            {
              q: {
                id: "`show ip bgp` menampilkan prefix dari iBGP tanpa tanda `>`, dan detailnya menyebut next hop inaccessible. Apa akibatnya?",
                en: "`show ip bgp` shows an iBGP prefix without `>`, and its details say the next hop is inaccessible. What is the result?",
              },
              options: [
                { id: "Prefix dipakai dengan AD 255", en: "The prefix is used with AD 255" },
                { id: "Prefix dipakai lewat default route Null0", en: "The prefix is used through a Null0 default route" },
                { id: "Prefix tidak dipasang di routing table", en: "The prefix is not installed in the routing table" },
                { id: "Sesi iBGP langsung diputus", en: "The iBGP session is dropped at once" },
              ],
              answer: 2,
              why: {
                id: "Jalur dengan next hop yang tidak terjangkau tidak ikut dibandingkan. Sesi tetap Established, sehingga masalah ini mudah terlewat.",
                en: "A path with an unreachable next hop is left out of the comparison. The session stays Established, so this problem is easy to miss.",
              },
            },
          ],
        },
        {
          id: "ccnp-8",
          title: { id: "IS-IS: Level 1, Level 2, dan NET", en: "IS-IS: Level 1, Level 2, and the NET" },
          summary: {
            id: "Routing link-state yang dipakai provider, data center, dan underlay SD-Access: NET, area dan level, metric, DIS, route leaking, dan troubleshooting.",
            en: "The link-state protocol used by providers, data centers, and SD-Access underlays: the NET, areas and levels, metrics, the DIS, route leaking, and troubleshooting.",
          },
          sections: [
            {
              title: { id: "Mengenal IS-IS", en: "Getting to know IS-IS" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**IS-IS** (Intermediate System to Intermediate System) adalah routing protocol **link-state** seperti OSPF. Setiap router mengirim **LSP** (link-state PDU), menyusun peta jaringan yang sama, lalu menghitung jalur terpendek dengan SPF. Bedanya, paket IS-IS berjalan **langsung di atas Layer 2**, bukan di dalam IP.",
                    en: "**IS-IS** (Intermediate System to Intermediate System) is a **link-state** routing protocol like OSPF. Each router floods **LSPs** (link-state PDUs), builds the same map of the network, and computes shortest paths with SPF. The difference is that IS-IS packets run **directly over Layer 2**, not inside IP.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Cakupan ujian: IS-IS tidak tercantum di blueprint ENCOR v1.2. Di CCIE Enterprise, IS-IS muncul sebagai protokol underlay SD-Access, dan jalur Service Provider membahasnya lebih dalam.",
                    en: "Exam scope: IS-IS is not listed on the ENCOR v1.2 blueprint. In CCIE Enterprise it appears as the SD-Access underlay protocol, and the Service Provider track covers it in more depth.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "IS-IS dan OSPF", en: "IS-IS versus OSPF" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "IS-IS", en: "IS-IS" },
                    { id: "OSPF", en: "OSPF" },
                  ],
                  rows: [
                    [
                      { id: "Dibawa oleh", en: "Carried by" },
                      { id: "Frame Layer 2", en: "Layer 2 frames" },
                      { id: "IP protocol 89", en: "IP protocol 89" },
                    ],
                    [
                      { id: "Administrative distance", en: "Administrative distance" },
                      { id: "115", en: "115" },
                      { id: "110", en: "110" },
                    ],
                    [
                      { id: "Backbone", en: "Backbone" },
                      { id: "Rangkaian router Level 2 yang tersambung", en: "A connected chain of Level 2 routers" },
                      { id: "Area 0", en: "Area 0" },
                    ],
                    [
                      { id: "Batas area", en: "Area border" },
                      { id: "Di link antar router", en: "On the link between routers" },
                      { id: "Di dalam router (ABR)", en: "Inside the router (ABR)" },
                    ],
                    [
                      { id: "Metric default", en: "Default metric" },
                      { id: "10 per interface", en: "10 per interface" },
                      { id: "Dari bandwidth", en: "From bandwidth" },
                    ],
                    [
                      { id: "IPv4 dan IPv6", en: "IPv4 and IPv6" },
                      { id: "Satu proses", en: "One process" },
                      { id: "OSPFv2 dan OSPFv3", en: "OSPFv2 and OSPFv3" },
                    ],
                    [
                      { id: "Router terpilih di LAN", en: "Elected LAN router" },
                      { id: "DIS, tanpa cadangan", en: "DIS, no backup" },
                      { id: "DR dan BDR", en: "DR and BDR" },
                    ],
                  ],
                },
              ],
            },
            {
              title: { id: "NET: identitas router", en: "The NET: a router's identity" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Setiap router IS-IS butuh **NET (Network Entity Title)**. Contoh `49.0001.0102.5500.2001.00` dibaca dari kanan ke kiri.",
                    en: "Every IS-IS router needs a **NET (Network Entity Title)**. Read the example `49.0001.0102.5500.2001.00` from right to left.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Bagian NET", en: "Parts of a NET" },
                  head: [
                    { id: "Bagian", en: "Part" },
                    { id: "Nilai", en: "Value" },
                    { id: "Aturan", en: "Rule" },
                  ],
                  rows: [
                    [
                      { id: "NSEL", en: "NSEL" },
                      { id: "`00`", en: "`00`" },
                      { id: "Selalu 00 untuk router", en: "Always 00 for a router" },
                    ],
                    [
                      { id: "System ID", en: "System ID" },
                      { id: "`0102.5500.2001`", en: "`0102.5500.2001`" },
                      { id: "6 byte, unik di seluruh domain", en: "6 bytes, unique across the domain" },
                    ],
                    [
                      { id: "Area ID", en: "Area ID" },
                      { id: "`49.0001`", en: "`49.0001`" },
                      { id: "Sama untuk router Level 1 yang bertetangga", en: "The same for neighboring Level 1 routers" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Cara mudah membuat system ID: tulis loopback dengan tiga digit per oktet, lalu bagi per empat digit. Loopback 10.255.2.1 menjadi 010.255.002.001, lalu `0102.5500.2001`. Awalan **49** berarti alamat privat.",
                    en: "An easy way to build the system ID: write the loopback with three digits per octet, then regroup in fours. Loopback 10.255.2.1 becomes 010.255.002.001, then `0102.5500.2001`. The **49** prefix means private addressing.",
                  },
                },
              ],
            },
            {
              title: { id: "Level 1 dan Level 2", en: "Level 1 and Level 2" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Router **Level 1 (L1)** hanya mengenal rute di dalam area sendiri. Router **Level 2 (L2)** membentuk backbone antar area. Router **Level 1-2 (L1/L2)** menjalankan keduanya dengan dua database terpisah. Cisco memakai L1/L2 sebagai default.",
                    en: "A **Level 1 (L1)** router knows only the routes in its own area. **Level 2 (L2)** routers form the backbone between areas. A **Level 1-2 (L1/L2)** router runs both, with two separate databases. Cisco defaults to L1/L2.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Kapan adjacency terbentuk", en: "When an adjacency forms" },
                  head: [
                    { id: "Router A", en: "Router A" },
                    { id: "Router B", en: "Router B" },
                    { id: "Area sama", en: "Same area" },
                    { id: "Area berbeda", en: "Different area" },
                  ],
                  rows: [
                    [
                      { id: "L1", en: "L1" },
                      { id: "L1", en: "L1" },
                      { id: "Level 1", en: "Level 1" },
                      { id: "Tidak ada", en: "None" },
                    ],
                    [
                      { id: "L1", en: "L1" },
                      { id: "L2", en: "L2" },
                      { id: "Tidak ada", en: "None" },
                      { id: "Tidak ada", en: "None" },
                    ],
                    [
                      { id: "L1", en: "L1" },
                      { id: "L1/L2", en: "L1/L2" },
                      { id: "Level 1", en: "Level 1" },
                      { id: "Tidak ada", en: "None" },
                    ],
                    [
                      { id: "L2", en: "L2" },
                      { id: "L2", en: "L2" },
                      { id: "Level 2", en: "Level 2" },
                      { id: "Level 2", en: "Level 2" },
                    ],
                    [
                      { id: "L1/L2", en: "L1/L2" },
                      { id: "L1/L2", en: "L1/L2" },
                      { id: "Level 1 dan Level 2", en: "Level 1 and Level 2" },
                      { id: "Level 2", en: "Level 2" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Router L1/L2 yang terhubung ke area lain memasang **attached bit (ATT)** di LSP Level 1. Router L1 lalu membuat **default route** ke router L1/L2 terdekat. Rute L1 otomatis masuk ke L2, tetapi rute L2 tidak masuk ke L1.",
                    en: "An L1/L2 router connected to another area sets the **attached bit (ATT)** in its Level 1 LSP. L1 routers then install a **default route** to the nearest L1/L2 router. L1 routes enter L2 automatically, but L2 routes do not enter L1.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Default route itu bisa memilih jalur yang tidak optimal jika ada dua router L1/L2. **Route leaking** memasukkan prefix L2 tertentu ke L1, dan rute itu tampil dengan kode `i ia`.",
                    en: "That default route can pick a suboptimal path when there are two L1/L2 routers. **Route leaking** injects chosen L2 prefixes into L1, where they appear with code `i ia`.",
                  },
                },
              ],
            },
            {
              title: { id: "Konfigurasi IS-IS", en: "Configuring IS-IS" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "IS-IS tidak memakai perintah `network`. Aktifkan di setiap interface dengan `ip router isis`. Loopback cukup dijadikan `passive-interface`, dan prefix-nya tetap diiklankan.",
                    en: "IS-IS has no `network` command. Enable it on each interface with `ip router isis`. A loopback only needs `passive-interface`, and its prefix is still advertised.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: {
                    id: "Router L1/L2 dengan wide metric dan route leaking",
                    en: "An L1/L2 router with wide metrics and route leaking",
                  },
                  code: [
                    "R2(config)# router isis",
                    "R2(config-router)# net 49.0001.0102.5500.2002.00",
                    "R2(config-router)# is-type level-1-2",
                    "R2(config-router)# metric-style wide",
                    "R2(config-router)# log-adjacency-changes",
                    "R2(config-router)# passive-interface Loopback0",
                    "R2(config-router)# redistribute isis ip level-2 into level-1 distribute-list 100",
                    "R2(config)# access-list 100 permit ip 172.16.4.0 0.0.0.255 any",
                    "!",
                    "R2(config)# interface GigabitEthernet0/0/1",
                    "R2(config-if)# ip router isis",
                    "R2(config-if)# isis network point-to-point",
                    "R2(config-if)# isis circuit-type level-2-only",
                    "R2(config-if)# isis metric 20",
                  ].join('\n'),
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "**Metric**: setiap interface bernilai 10, berapa pun bandwidth-nya. Atur `isis metric` sendiri agar link cepat lebih disukai.",
                      en: "**Metric**: every interface costs 10 regardless of bandwidth. Set `isis metric` yourself so faster links are preferred.",
                    },
                    {
                      id: "**Narrow metric** (default lama) hanya sampai 63 per link. **Wide metric** sampai 16 juta dan dibutuhkan oleh segment routing dan traffic engineering. Pakai gaya yang sama di semua router.",
                      en: "**Narrow metrics** (the old default) stop at 63 per link. **Wide metrics** reach 16 million and are required by segment routing and traffic engineering. Use the same style on every router.",
                    },
                    {
                      id: "**Overload bit**: `set-overload-bit on-startup 300` membuat router lain menghindari router ini sebagai jalur transit selama 300 detik setelah reload.",
                      en: "**Overload bit**: `set-overload-bit on-startup 300` makes other routers avoid this one for transit for 300 seconds after a reload.",
                    },
                    {
                      id: "Untuk IPv6, tambahkan `ipv6 router isis` di interface, dan `multi-topology` di `address-family ipv6` jika topologi IPv4 dan IPv6 berbeda.",
                      en: "For IPv6, add `ipv6 router isis` on the interface, and `multi-topology` under `address-family ipv6` if the IPv4 and IPv6 topologies differ.",
                    },
                  ],
                },
              ],
            },
            {
              title: { id: "DIS dan troubleshooting", en: "The DIS and troubleshooting" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Di segmen broadcast, IS-IS memilih **DIS (Designated Intermediate System)** berdasarkan priority tertinggi (default 64), lalu MAC address tertinggi. Berbeda dengan DR di OSPF, tidak ada cadangan dan pemilihannya **preemptive**. Semua router di segmen tetap saling bertetangga. Untuk link yang hanya berisi dua router, pakai `isis network point-to-point`.",
                    en: "On broadcast segments, IS-IS elects a **DIS (Designated Intermediate System)** by highest priority (default 64), then highest MAC address. Unlike the OSPF DR, there is no backup and the election is **preemptive**. All routers on the segment still become neighbors. For links with only two routers, use `isis network point-to-point`.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Adjacency tidak terbentuk", en: "The adjacency does not form" },
                  head: [
                    { id: "Penyebab", en: "Cause" },
                    { id: "Cara memeriksa", en: "How to check" },
                  ],
                  rows: [
                    [
                      { id: "Area berbeda pada router L1", en: "Different areas on L1 routers" },
                      { id: "`show isis neighbors`, bandingkan `net`", en: "`show isis neighbors`, compare the `net`" },
                    ],
                    [
                      { id: "Level tidak cocok", en: "Level mismatch" },
                      { id: "`show clns interface`", en: "`show clns interface`" },
                    ],
                    [
                      { id: "MTU berbeda (hello diisi sampai penuh)", en: "Different MTU (hellos are padded to full size)" },
                      { id: "`show interfaces`, lihat MTU", en: "`show interfaces`, read the MTU" },
                    ],
                    [
                      { id: "Tipe network berbeda", en: "Different network type" },
                      { id: "Point-to-point di satu sisi saja", en: "Point-to-point on one side only" },
                    ],
                    [
                      { id: "Autentikasi berbeda", en: "Authentication mismatch" },
                      { id: "`debug isis adj-packets`", en: "`debug isis adj-packets`" },
                    ],
                    [
                      { id: "System ID ganda", en: "Duplicate system ID" },
                      { id: "Log `DUP_SYSTEM_ID`", en: "The `DUP_SYSTEM_ID` log message" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Hello dan hold timer **tidak harus sama** antar tetangga. Default-nya hello 10 detik dan hold time 30 detik. Subnet IP tetap perlu cocok agar next hop bisa dipakai.",
                    en: "Hello and hold timers **do not have to match** between neighbors. The defaults are a 10-second hello and a 30-second hold time. IP subnets must still match for the next hop to work.",
                  },
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show isis neighbors",
              note: {
                id: "Tetangga, tipe adjacency (L1, L2, L1L2), dan status UP.",
                en: "Neighbors, adjacency type (L1, L2, L1L2), and the UP state.",
              },
            },
            {
              cmd: "show clns interface GigabitEthernet0/0/1",
              note: {
                id: "Level, metric, DIS, dan timer di satu interface.",
                en: "Level, metric, DIS, and timers on one interface.",
              },
            },
            {
              cmd: "show isis database",
              note: {
                id: "Daftar LSP per level. Kolom ATT/P/OL menampilkan attached bit dan overload bit.",
                en: "LSPs per level. The ATT/P/OL column shows the attached and overload bits.",
              },
            },
            {
              cmd: "show isis database detail R2.00-00",
              note: {
                id: "Isi satu LSP: tetangga dan prefix yang diiklankan.",
                en: "One LSP in full: its neighbors and advertised prefixes.",
              },
            },
            {
              cmd: "show ip route isis",
              note: {
                id: "Rute IS-IS: `i L1`, `i L2`, atau `i ia` untuk rute yang di-leak.",
                en: "IS-IS routes: `i L1`, `i L2`, or `i ia` for leaked routes.",
              },
            },
            {
              cmd: "show isis topology",
              note: {
                id: "Metric dan next hop ke setiap router di domain.",
                en: "Metric and next hop to every router in the domain.",
              },
            },
            {
              cmd: "show ip protocols",
              note: {
                id: "Proses IS-IS, interface aktif, passive interface, dan redistribution.",
                en: "The IS-IS process, active and passive interfaces, and redistribution.",
              },
            },
          ],
          takeaways: [
            {
              id: "IS-IS berjalan langsung di Layer 2 dan memakai AD 115.",
              en: "IS-IS runs directly over Layer 2 and has AD 115.",
            },
            {
              id: "NET terdiri dari area ID, system ID 6 byte, dan NSEL 00.",
              en: "A NET is an area ID, a 6-byte system ID, and NSEL 00.",
            },
            {
              id: "Adjacency L1 butuh area yang sama; adjacency L2 tidak.",
              en: "L1 adjacencies need the same area; L2 adjacencies do not.",
            },
            {
              id: "Router L1 keluar area lewat default route dari attached bit.",
              en: "L1 routers leave the area through the default route created by the attached bit.",
            },
            {
              id: "Semua interface bernilai 10, jadi atur metric dan pakai `metric-style wide`.",
              en: "Every interface costs 10, so set metrics yourself and use `metric-style wide`.",
            },
          ],
          lab: {
            title: { id: "IS-IS dua area dengan route leaking", en: "Two-area IS-IS with route leaking" },
            goal: {
              id: "R1 dan R4 adalah router Level 1 di area yang berbeda. R2 dan R3 adalah router Level 1-2 yang membentuk backbone Level 2. R2 juga memasukkan 172.16.4.0/24 ke area 49.0001 lewat route leaking.",
              en: "R1 and R4 are Level 1 routers in different areas. R2 and R3 are Level 1-2 routers that form the Level 2 backbone. R2 also leaks 172.16.4.0/24 into area 49.0001.",
            },
            topology: {
              height: 360,
              nodes: [
                {
                  name: "R1",
                  type: "router",
                  x: 150,
                  y: 90,
                  notes: ["Level 1", "LAN 172.16.1.0/24"],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 150,
                  y: 275,
                  notes: ["Level 1-2", "Lo0: 10.255.2.2"],
                },
                {
                  name: "R3",
                  type: "router",
                  x: 650,
                  y: 275,
                  notes: ["Level 1-2", "Lo0: 10.255.2.3"],
                },
                {
                  name: "R4",
                  type: "router",
                  x: 650,
                  y: 90,
                  notes: ["Level 1", "LAN 172.16.4.0/24"],
                },
              ],
              links: [
                {
                  a: "R1",
                  b: "R2",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "10.1.12.0/30",
                },
                {
                  a: "R2",
                  b: "R3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/1",
                  net: "10.1.23.0/30",
                },
                {
                  a: "R3",
                  b: "R4",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "10.1.34.0/30",
                },
              ],
              zones: [
                {
                  x: 20,
                  y: 10,
                  w: 300,
                  h: 340,
                  label: { id: "Area 49.0001", en: "Area 49.0001" },
                },
                {
                  x: 480,
                  y: 10,
                  w: 300,
                  h: 340,
                  label: { id: "Area 49.0002", en: "Area 49.0002" },
                },
              ],
            },
            configs: [
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.2.2 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 10.1.12.2 255.255.255.252",
                  " ip router isis",
                  " isis network point-to-point",
                  " isis circuit-type level-1",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3",
                  " ip address 10.1.23.1 255.255.255.252",
                  " ip router isis",
                  " isis network point-to-point",
                  " isis circuit-type level-2-only",
                  " no shutdown",
                  "!",
                  "access-list 100 permit ip 172.16.4.0 0.0.0.255 any",
                  "!",
                  "router isis",
                  " net 49.0001.0102.5500.2002.00",
                  " is-type level-1-2",
                  " metric-style wide",
                  " log-adjacency-changes",
                  " passive-interface Loopback0",
                  " redistribute isis ip level-2 into level-1 distribute-list 100",
                ].join('\n'),
              },
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.2.1 255.255.255.255",
                  "!",
                  "interface Loopback10",
                  " description LAN",
                  " ip address 172.16.1.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R2",
                  " ip address 10.1.12.1 255.255.255.252",
                  " ip router isis",
                  " isis network point-to-point",
                  " no shutdown",
                  "!",
                  "router isis",
                  " net 49.0001.0102.5500.2001.00",
                  " is-type level-1",
                  " metric-style wide",
                  " log-adjacency-changes",
                  " passive-interface Loopback0",
                  " passive-interface Loopback10",
                ].join('\n'),
              },
              {
                device: "R3",
                code: [
                  "hostname R3",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.2.3 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R4",
                  " ip address 10.1.34.1 255.255.255.252",
                  " ip router isis",
                  " isis network point-to-point",
                  " isis circuit-type level-1",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R2",
                  " ip address 10.1.23.2 255.255.255.252",
                  " ip router isis",
                  " isis network point-to-point",
                  " isis circuit-type level-2-only",
                  " no shutdown",
                  "!",
                  "router isis",
                  " net 49.0002.0102.5500.2003.00",
                  " is-type level-1-2",
                  " metric-style wide",
                  " log-adjacency-changes",
                  " passive-interface Loopback0",
                ].join('\n'),
              },
              {
                device: "R4",
                code: [
                  "hostname R4",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.2.4 255.255.255.255",
                  "!",
                  "interface Loopback10",
                  " description LAN",
                  " ip address 172.16.4.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R3",
                  " ip address 10.1.34.2 255.255.255.252",
                  " ip router isis",
                  " isis network point-to-point",
                  " no shutdown",
                  "!",
                  "router isis",
                  " net 49.0002.0102.5500.2004.00",
                  " is-type level-1",
                  " metric-style wide",
                  " log-adjacency-changes",
                  " passive-interface Loopback0",
                  " passive-interface Loopback10",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show isis neighbors` di R2 menampilkan R1 sebagai L1 dan R3 sebagai L2, keduanya UP.",
                en: "`show isis neighbors` on R2 shows R1 as L1 and R3 as L2, both UP.",
              },
              {
                id: "`show ip route isis` di R1 menampilkan default route `i*L1` dan 172.16.4.0/24 dengan kode `i ia`.",
                en: "`show ip route isis` on R1 shows the default route `i*L1` and 172.16.4.0/24 with code `i ia`.",
              },
              {
                id: "`show ip route isis` di R4 hanya menampilkan default route untuk area lain, karena R3 tidak melakukan route leaking.",
                en: "`show ip route isis` on R4 shows only a default route for the other area, because R3 leaks nothing.",
              },
              {
                id: "Dari R1, `ping 172.16.4.1 source Loopback10` berhasil.",
                en: "From R1, `ping 172.16.4.1 source Loopback10` works.",
              },
              {
                id: "Ganti area di `net` milik R1 menjadi 49.0009. Adjacency L1 dengan R2 putus. Kembalikan setelahnya.",
                en: "Change the area in R1's `net` to 49.0009. The L1 adjacency with R2 drops. Restore it afterwards.",
              },
            ],
          },
          quiz: [
            {
              q: { id: "Di mana paket IS-IS dibawa?", en: "What carries IS-IS packets?" },
              options: [
                { id: "UDP port 520", en: "UDP port 520" },
                { id: "TCP port 179", en: "TCP port 179" },
                { id: "IP protocol 89", en: "IP protocol 89" },
                { id: "Langsung di dalam frame Layer 2", en: "Layer 2 frames directly" },
              ],
              answer: 3,
              why: {
                id: "Karena tidak memakai IP, IS-IS tidak bisa diserang dari jaringan jauh lewat paket IP dan bisa membawa IPv4 maupun IPv6.",
                en: "Because it does not use IP, IS-IS cannot be attacked with IP packets from remote networks, and it can carry both IPv4 and IPv6.",
              },
            },
            {
              q: {
                id: "Pada NET `49.0002.0102.5500.2004.00`, bagian mana yang merupakan system ID?",
                en: "In the NET `49.0002.0102.5500.2004.00`, which part is the system ID?",
              },
              options: [
                { id: "`2004.00`", en: "`2004.00`" },
                { id: "`49.0002`", en: "`49.0002`" },
                { id: "`0102.5500.2004`", en: "`0102.5500.2004`" },
                { id: "`0002.0102.5500`", en: "`0002.0102.5500`" },
              ],
              answer: 2,
              why: {
                id: "System ID selalu 6 byte tepat sebelum NSEL 00. Semua yang ada di kirinya adalah area ID.",
                en: "The system ID is always the 6 bytes just before NSEL 00. Everything to its left is the area ID.",
              },
            },
            {
              q: {
                id: "Berapa administrative distance default IS-IS di Cisco?",
                en: "What is the default administrative distance of IS-IS on Cisco?",
              },
              options: [
                { id: "170", en: "170" },
                { id: "120", en: "120" },
                { id: "115", en: "115" },
                { id: "110", en: "110" },
              ],
              answer: 2,
              why: {
                id: "Jika prefix yang sama dipelajari dari OSPF (110) dan IS-IS (115), rute OSPF yang masuk ke tabel.",
                en: "If the same prefix comes from OSPF (110) and IS-IS (115), the OSPF route enters the table.",
              },
            },
            {
              q: {
                id: "Dua router L1 terhubung langsung. R1 memakai area 49.0001 dan R2 memakai 49.0002. Apa hasilnya?",
                en: "Two L1 routers are directly connected. R1 uses area 49.0001 and R2 uses 49.0002. What happens?",
              },
              options: [
                { id: "Tidak ada adjacency yang terbentuk", en: "No adjacency forms" },
                { id: "Terbentuk adjacency Level 2", en: "A Level 2 adjacency forms" },
                { id: "R2 otomatis pindah ke area 49.0001", en: "R2 moves to area 49.0001 automatically" },
                { id: "Terbentuk adjacency Level 1", en: "A Level 1 adjacency forms" },
              ],
              answer: 0,
              why: {
                id: "Level 1 mewajibkan area yang sama. Jika keduanya L1/L2, akan terbentuk adjacency Level 2.",
                en: "Level 1 requires the same area. If both were L1/L2, a Level 2 adjacency would form.",
              },
            },
            {
              q: {
                id: "Dua router L1/L2 berada di area berbeda. Adjacency apa yang terbentuk?",
                en: "Two L1/L2 routers are in different areas. Which adjacency forms?",
              },
              options: [
                { id: "Level 1 saja", en: "Level 1 only" },
                { id: "Level 2 saja", en: "Level 2 only" },
                { id: "Level 1 dan Level 2", en: "Level 1 and Level 2" },
                { id: "Tidak ada", en: "None" },
              ],
              answer: 1,
              why: {
                id: "Level 1 gagal karena area berbeda, sedangkan Level 2 tidak memeriksa area.",
                en: "Level 1 fails because the areas differ, while Level 2 does not check the area.",
              },
            },
            {
              q: {
                id: "Bagaimana router L1 mencapai tujuan di area lain secara default?",
                en: "How does an L1 router reach destinations in other areas by default?",
              },
              options: [
                {
                  id: "Lewat default route ke router L1/L2 terdekat",
                  en: "Through a default route to the nearest L1/L2 router",
                },
                { id: "Lewat LSA tipe 3 yang dibuat oleh ABR", en: "Through type 3 LSAs created by an ABR" },
                {
                  id: "Lewat semua prefix L2 yang disalin otomatis ke L1",
                  en: "Through all L2 prefixes copied into L1 automatically",
                },
                { id: "Lewat static route yang wajib ditulis manual", en: "Through static routes that must be typed in" },
              ],
              answer: 0,
              why: {
                id: "Router L1/L2 memasang attached bit, dan router L1 membuat default route darinya. Area L1 mirip totally stubby area di OSPF.",
                en: "The L1/L2 router sets the attached bit, and L1 routers build a default route from it. An L1 area resembles an OSPF totally stubby area.",
              },
            },
            {
              q: {
                id: "Apa arti kode `i ia` pada `show ip route`?",
                en: "What does the code `i ia` in `show ip route` mean?",
              },
              options: [
                { id: "Rute L2 yang di-leak ke L1", en: "An L2 route leaked into L1" },
                { id: "Rute eksternal dari BGP", en: "An external route from BGP" },
                { id: "Rute L1 di area yang sama", en: "An L1 route in the same area" },
                { id: "Rute yang sedang tidak aktif", en: "An inactive route" },
              ],
              answer: 0,
              why: {
                id: "ia berarti inter-area. Rute L1 biasa tampil sebagai i L1 dan rute backbone sebagai i L2.",
                en: "ia means inter-area. Normal L1 routes show as i L1 and backbone routes as i L2.",
              },
            },
            {
              q: {
                id: "Link 1 Gbps dan 100 Gbps sama-sama memakai metric default. Berapa metric keduanya di IS-IS?",
                en: "A 1 Gbps link and a 100 Gbps link both use the default metric. What are their IS-IS metrics?",
              },
              options: [
                { id: "1 dan 1", en: "1 and 1" },
                { id: "100 dan 1", en: "100 and 1" },
                { id: "Keduanya 10", en: "Both are 10" },
                { id: "1000 dan 10", en: "1000 and 10" },
              ],
              answer: 2,
              why: {
                id: "IS-IS tidak menghitung metric dari bandwidth. Tanpa pengaturan manual, jalur dipilih berdasarkan jumlah hop.",
                en: "IS-IS does not derive metrics from bandwidth. Without manual settings, paths are chosen by hop count.",
              },
            },
            {
              q: { id: "Mengapa `metric-style wide` dianjurkan?", en: "Why is `metric-style wide` recommended?" },
              options: [
                { id: "LSP dikirim dengan TCP agar lebih andal", en: "LSPs are sent over TCP for reliability" },
                { id: "Metric per link bisa lebih besar dari 63", en: "Link metrics can exceed 63" },
                { id: "Adjacency L1 bisa melewati batas area", en: "L1 adjacencies can cross area borders" },
                { id: "Hello dikirim lebih jarang untuk menghemat CPU", en: "Hellos are sent less often to save CPU" },
              ],
              answer: 1,
              why: {
                id: "Wide metric juga dibutuhkan segment routing dan traffic engineering. Router narrow dan wide tidak saling memahami prefix, jadi samakan di semua router.",
                en: "Segment routing and traffic engineering also need wide metrics. Narrow-only and wide-only routers do not understand each other's prefixes, so keep the style the same everywhere.",
              },
            },
            {
              q: {
                id: "Perintah apa yang mengaktifkan IS-IS IPv4 di sebuah interface?",
                en: "Which command enables IPv4 IS-IS on an interface?",
              },
              options: [
                { id: "`ip router isis`", en: "`ip router isis`" },
                { id: "`isis enable ipv4 unicast`", en: "`isis enable ipv4 unicast`" },
                { id: "`network 10.0.0.0 0.0.0.255 area 0`", en: "`network 10.0.0.0 0.0.0.255 area 0`" },
                { id: "`ip isis neighbor 10.0.12.2`", en: "`ip isis neighbor 10.0.12.2`" },
              ],
              answer: 0,
              why: {
                id: "IS-IS tidak memakai perintah network. Prefix interface ikut diiklankan begitu IS-IS aktif di interface itu.",
                en: "IS-IS does not use a network command. The interface prefix is advertised as soon as IS-IS is enabled there.",
              },
            },
            {
              q: {
                id: "Router dengan priority lebih tinggi bergabung ke LAN yang sudah punya DIS. Apa yang terjadi?",
                en: "A router with a higher priority joins a LAN that already has a DIS. What happens?",
              },
              options: [
                { id: "Router baru menjadi backup DIS", en: "The new router becomes the backup DIS" },
                { id: "Router baru langsung menjadi DIS", en: "The new router becomes the DIS at once" },
                { id: "DIS lama bertahan sampai mati", en: "The old DIS stays until it fails" },
                { id: "Semua adjacency di LAN dibangun ulang", en: "All adjacencies on the LAN are rebuilt" },
              ],
              answer: 1,
              why: {
                id: "Pemilihan DIS bersifat preemptive, berbeda dengan DR di OSPF. IS-IS tidak punya backup DIS.",
                en: "DIS election is preemptive, unlike the OSPF DR. IS-IS has no backup DIS.",
              },
            },
            {
              q: {
                id: "Ping antar dua router berhasil, tetapi adjacency IS-IS tidak naik. Satu sisi memakai MTU 1500 dan sisi lain 9000. Mengapa?",
                en: "Pings between two routers work, but the IS-IS adjacency does not come up. One side has MTU 1500 and the other 9000. Why?",
              },
              options: [
                { id: "Ping mengubah MTU secara otomatis", en: "Ping changes the MTU automatically" },
                { id: "MTU menentukan area ID", en: "The MTU sets the area ID" },
                { id: "IS-IS hanya berjalan di MTU 1500", en: "IS-IS runs only at MTU 1500" },
                { id: "Hello diisi sampai ukuran MTU penuh", en: "Hellos are padded to the full MTU" },
              ],
              answer: 3,
              why: {
                id: "Hello padding membuat perbedaan MTU terdeteksi lebih awal, karena hello yang besar dibuang oleh sisi dengan MTU kecil.",
                en: "Hello padding exposes MTU mismatches early, because the large hellos are dropped by the side with the small MTU.",
              },
            },
            {
              q: {
                id: "R1 memakai hello interval 10 detik dan R2 memakai 3 detik. Apa akibatnya pada adjacency IS-IS?",
                en: "R1 uses a 10-second hello interval and R2 uses 3 seconds. What happens to the IS-IS adjacency?",
              },
              options: [
                { id: "Adjacency gagal karena timer berbeda", en: "The adjacency fails because timers differ" },
                { id: "R2 mengikuti nilai R1", en: "R2 adopts R1's value" },
                { id: "Adjacency tetap terbentuk", en: "The adjacency still forms" },
                { id: "Adjacency hanya terbentuk di Level 2", en: "The adjacency forms only at Level 2" },
              ],
              answer: 2,
              why: {
                id: "Setiap router mengirim hold time-nya sendiri di dalam hello, dan tetangga memakai nilai itu. Ini berbeda dengan OSPF.",
                en: "Each router sends its own hold time in its hellos, and the neighbor uses that value. This differs from OSPF.",
              },
            },
            {
              q: {
                id: "Sebuah router butuh waktu mengisi tabel BGP setelah reload. Fitur IS-IS mana yang mencegah trafik transit lewat router itu sementara waktu?",
                en: "A router needs time to fill its BGP table after a reload. Which IS-IS feature keeps transit traffic away from it meanwhile?",
              },
              options: [
                { id: "Hello padding", en: "Hello padding" },
                { id: "Circuit type", en: "Circuit type" },
                { id: "Attached bit", en: "Attached bit" },
                { id: "Overload bit", en: "Overload bit" },
              ],
              answer: 3,
              why: {
                id: "`set-overload-bit on-startup` membuat router lain tetap bisa mencapai prefix milik router itu, tetapi tidak memakainya sebagai transit.",
                en: "With `set-overload-bit on-startup`, other routers can still reach that router's own prefixes but do not use it for transit.",
              },
            },
            {
              q: { id: "Apa syarat backbone Level 2 di IS-IS?", en: "What is required of the IS-IS Level 2 backbone?" },
              options: [
                { id: "Semua router L2 harus berada di area 49.0000", en: "All L2 routers must be in area 49.0000" },
                { id: "Semua router L2 harus terhubung ke DIS yang sama", en: "All L2 routers must share one DIS" },
                { id: "Semua router L2 harus menjalankan OSPF area 0", en: "All L2 routers must run OSPF area 0" },
                { id: "Semua router L2 tersambung tanpa terputus", en: "All L2 routers must be contiguous" },
              ],
              answer: 3,
              why: {
                id: "Backbone IS-IS adalah rangkaian adjacency L2, dan boleh melintasi beberapa area. Jika terputus, area di kedua sisi tidak saling menjangkau.",
                en: "The IS-IS backbone is a chain of L2 adjacencies and may span several areas. If it breaks, areas on each side lose contact.",
              },
            },
            {
              q: {
                id: "Di antara dua router core hanya dibutuhkan adjacency Level 2. Perintah interface mana yang tepat?",
                en: "Only a Level 2 adjacency is needed between two core routers. Which interface command is right?",
              },
              options: [
                { id: "`isis priority 0 level-2`", en: "`isis priority 0 level-2`" },
                { id: "`isis circuit-type level-2-only`", en: "`isis circuit-type level-2-only`" },
                { id: "`isis metric 2 level-2`", en: "`isis metric 2 level-2`" },
                { id: "`is-type level-2-only`", en: "`is-type level-2-only`" },
              ],
              answer: 1,
              why: {
                id: "circuit-type berlaku per interface. is-type ditulis di bawah router isis dan berlaku untuk seluruh router.",
                en: "circuit-type applies per interface. is-type is written under router isis and applies to the whole router.",
              },
            },
            {
              q: {
                id: "Prefix yang sama dipelajari sebagai rute L1 dengan metric 50 dan rute L2 dengan metric 20. Mana yang dipakai?",
                en: "The same prefix is learned as an L1 route with metric 50 and an L2 route with metric 20. Which is used?",
              },
              options: [
                { id: "Rute L1", en: "Rute L1" },
                { id: "Keduanya, dengan load balancing", en: "Both, with load balancing" },
                { id: "Tidak ada, karena bentrok", en: "Neither, because they conflict" },
                { id: "Rute L2", en: "Rute L2" },
              ],
              answer: 0,
              why: {
                id: "Router lebih menyukai rute L1 daripada L2 tanpa melihat metric. Metric hanya dibandingkan di dalam level yang sama.",
                en: "Routers prefer L1 routes over L2 routes regardless of metric. Metrics are compared only within the same level.",
              },
            },
            {
              q: {
                id: "Apa fungsi `passive-interface Loopback0` di bawah `router isis`?",
                en: "What does `passive-interface Loopback0` do under `router isis`?",
              },
              options: [
                { id: "Menunda pengiriman LSP sampai loopback dipakai", en: "Delays LSPs until the loopback is used" },
                {
                  id: "Mengiklankan prefix loopback tanpa mengirim hello",
                  en: "Advertises the loopback prefix without sending hellos",
                },
                { id: "Menjadikan loopback sebagai sumber system ID", en: "Makes the loopback the source of the system ID" },
                {
                  id: "Menghapus prefix loopback dari database IS-IS",
                  en: "Removes the loopback prefix from the IS-IS database",
                },
              ],
              answer: 1,
              why: {
                id: "Prefix loopback dibutuhkan sebagai tujuan sesi iBGP atau RLOC, tetapi tidak ada tetangga di balik loopback.",
                en: "The loopback prefix is needed as an iBGP peer address or RLOC, but there is no neighbor behind a loopback.",
              },
            },
            {
              q: {
                id: "Dua router tidak sengaja memakai system ID yang sama di area yang sama. Apa gejalanya?",
                en: "Two routers accidentally use the same system ID in one area. What is the symptom?",
              },
              options: [
                { id: "Metric semua link menjadi 63", en: "Every link metric becomes 63" },
                { id: "Area otomatis dibagi menjadi dua", en: "The area splits in two automatically" },
                { id: "Router kedua menjadi backup DIS", en: "The second router becomes the backup DIS" },
                { id: "LSP keduanya terus saling menimpa", en: "Their LSPs keep overwriting each other" },
              ],
              answer: 3,
              why: {
                id: "System ID mengidentifikasi pemilik LSP. Router lain melihat isi yang berganti-ganti, sehingga SPF berjalan terus dan rute tidak stabil.",
                en: "The system ID identifies the LSP owner. Other routers see its contents keep changing, so SPF runs constantly and routes are unstable.",
              },
            },
            {
              q: {
                id: "Mengapa link antar dua router Ethernet sebaiknya memakai `isis network point-to-point` di kedua sisi?",
                en: "Why should an Ethernet link between two routers use `isis network point-to-point` on both sides?",
              },
              options: [
                { id: "Metric link menjadi nol", en: "The link metric becomes zero" },
                { id: "IPv6 aktif tanpa konfigurasi", en: "IPv6 works without configuration" },
                { id: "Tidak perlu memilih DIS", en: "No DIS election is needed" },
                { id: "Area kedua router boleh berbeda di L1", en: "The routers may use different L1 areas" },
              ],
              answer: 2,
              why: {
                id: "Database juga lebih sederhana karena tidak ada pseudonode. Kedua sisi harus sama, karena format hello-nya berbeda.",
                en: "The database is also simpler because there is no pseudonode. Both sides must match, because the hello formats differ.",
              },
            },
          ],
        },
        {
          id: "ccnp-9",
          title: { id: "EIGRP: DUAL, metric, dan named mode", en: "EIGRP: DUAL, metrics, and named mode" },
          summary: {
            id: "Cara EIGRP memilih jalur dan cadangannya, konfigurasi classic dan named mode, variance, summarization, stub, serta troubleshooting.",
            en: "How EIGRP picks a path and its backup, classic and named mode configuration, variance, summarization, stub routing, and troubleshooting.",
          },
          sections: [
            {
              title: { id: "Cara kerja EIGRP", en: "How EIGRP works" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**EIGRP** adalah protokol **advanced distance vector** buatan Cisco. Router mengenal rute dari laporan tetangganya, bukan dari peta lengkap seperti OSPF. EIGRP hanya mengirim perubahan, dan bisa pindah ke jalur cadangan hampir seketika karena cadangannya sudah dihitung lebih dulu.",
                    en: "**EIGRP** is Cisco's **advanced distance vector** protocol. Routers learn routes from what neighbors report, not from a full map as in OSPF. EIGRP sends only changes, and it can switch to a backup path almost instantly because the backup is computed in advance.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Cakupan ujian: ENCOR v1.2 meminta perbandingan konsep EIGRP dan OSPF. Konfigurasi, named mode, dan optimasi EIGRP diuji di CCIE Enterprise.",
                    en: "Exam scope: ENCOR v1.2 asks you to compare EIGRP and OSPF concepts. EIGRP configuration, named mode, and tuning are tested in CCIE Enterprise.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Paket EIGRP", en: "EIGRP packets" },
                  head: [
                    { id: "Paket", en: "Packet" },
                    { id: "Fungsi", en: "Purpose" },
                    { id: "Cara kirim", en: "Delivery" },
                  ],
                  rows: [
                    [
                      { id: "Hello", en: "Hello" },
                      { id: "Menemukan dan menjaga tetangga", en: "Finds and maintains neighbors" },
                      { id: "Multicast 224.0.0.10", en: "Multicast 224.0.0.10" },
                    ],
                    [
                      { id: "Update", en: "Update" },
                      { id: "Mengirim rute", en: "Sends routes" },
                      { id: "Reliable (butuh ACK)", en: "Reliable (needs an ACK)" },
                    ],
                    [
                      { id: "Query", en: "Query" },
                      { id: "Menanyakan jalur lain saat rute hilang", en: "Asks for another path when a route is lost" },
                      { id: "Reliable", en: "Reliable" },
                    ],
                    [
                      { id: "Reply", en: "Reply" },
                      { id: "Menjawab query", en: "Answers a query" },
                      { id: "Reliable, unicast", en: "Reliable, unicast" },
                    ],
                    [
                      { id: "ACK", en: "ACK" },
                      { id: "Konfirmasi penerimaan", en: "Confirms receipt" },
                      { id: "Unicast", en: "Unicast" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "EIGRP memakai IP protocol 88. Default di Ethernet: hello 5 detik dan hold time 15 detik. Timer **tidak harus sama**, tetapi **nomor AS**, **K-value**, autentikasi, dan subnet harus cocok.",
                    en: "EIGRP uses IP protocol 88. Ethernet defaults are a 5-second hello and a 15-second hold time. Timers **do not have to match**, but the **AS number**, **K values**, authentication, and subnet must.",
                  },
                },
              ],
            },
            {
              title: { id: "Metric dan DUAL", en: "Metrics and DUAL" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Secara default metric dihitung dari **bandwidth terkecil** di sepanjang jalur dan **jumlah delay** semua interface keluar. Rumus classic: `256 x (10^7 / bandwidth terkecil dalam kbps + total delay dalam puluhan mikrodetik)`.",
                    en: "By default the metric comes from the **lowest bandwidth** along the path and the **sum of delays** on all outgoing interfaces. The classic formula is `256 x (10^7 / lowest bandwidth in kbps + total delay in tens of microseconds)`.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Contoh: bandwidth terkecil 100000 kbps dan total delay 200 mikrodetik (20 puluhan). Metric = 256 x (100 + 20) = **30720**.",
                    en: "Example: the lowest bandwidth is 100000 kbps and the total delay is 200 microseconds (20 tens). Metric = 256 x (100 + 20) = **30720**.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Istilah DUAL", en: "DUAL terms" },
                  head: [
                    { id: "Istilah", en: "Term" },
                    { id: "Arti", en: "Meaning" },
                  ],
                  rows: [
                    [
                      { id: "Reported distance (RD)", en: "Reported distance (RD)" },
                      { id: "Metric tetangga menuju tujuan", en: "The neighbor's own metric to the destination" },
                    ],
                    [
                      { id: "Feasible distance (FD)", en: "Feasible distance (FD)" },
                      { id: "Metric terbaik router ini menuju tujuan", en: "This router's best metric to the destination" },
                    ],
                    [
                      { id: "Successor", en: "Successor" },
                      { id: "Tetangga dengan jalur terbaik", en: "The neighbor on the best path" },
                    ],
                    [
                      { id: "Feasible successor (FS)", en: "Feasible successor (FS)" },
                      { id: "Cadangan yang dijamin bebas loop", en: "A backup guaranteed to be loop-free" },
                    ],
                    [
                      { id: "Feasibility condition", en: "Feasibility condition" },
                      { id: "RD tetangga < FD router ini", en: "Neighbor's RD < this router's FD" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Jika successor hilang dan ada feasible successor, router langsung memakainya. Jika tidak ada, rute menjadi **active** dan router mengirim **query** ke semua tetangga. Rute yang stabil berstatus **passive (P)**.",
                    en: "If the successor fails and a feasible successor exists, the router uses it at once. If none exists, the route becomes **active** and the router sends a **query** to all neighbors. A stable route is **passive (P)**.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Untuk mengarahkan jalur, ubah **delay**, bukan bandwidth. Nilai `bandwidth` juga dipakai QoS dan protokol lain.",
                    en: "To steer paths, change **delay**, not bandwidth. The `bandwidth` value is also used by QoS and other protocols.",
                  },
                },
              ],
            },
            {
              title: { id: "Konfigurasi classic dan named mode", en: "Classic and named mode configuration" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Classic mode** memakai nomor AS di perintah `router eigrp` dan sebagian pengaturan ditulis di interface. **Named mode** mengumpulkan semuanya di satu tempat, mendukung IPv4 dan IPv6, serta memakai **wide metric** 64-bit yang bisa membedakan link di atas 1 Gbps. Kedua mode bisa saling bertetangga.",
                    en: "**Classic mode** puts the AS number in `router eigrp` and some settings on interfaces. **Named mode** keeps everything in one place, supports IPv4 and IPv6, and uses 64-bit **wide metrics** that can tell apart links above 1 Gbps. The two modes can be neighbors.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Classic mode", en: "Classic mode" },
                  code: [
                    "R1(config)# router eigrp 100",
                    "R1(config-router)# eigrp router-id 10.255.3.1",
                    "R1(config-router)# network 10.2.0.0 0.0.255.255",
                    "R1(config-router)# network 172.16.1.0 0.0.0.255",
                    "R1(config-router)# passive-interface Loopback10",
                    "R1(config-router)# no auto-summary",
                  ].join('\n'),
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Named mode dengan autentikasi", en: "Named mode with authentication" },
                  code: [
                    "R1(config)# router eigrp KAMPUS",
                    "R1(config-router)# address-family ipv4 unicast autonomous-system 100",
                    "R1(config-router-af)# eigrp router-id 10.255.3.1",
                    "R1(config-router-af)# network 10.2.0.0 0.0.255.255",
                    "R1(config-router-af)# af-interface default",
                    "R1(config-router-af-interface)# authentication mode hmac-sha-256 KunciLab",
                    "R1(config-router-af-interface)# exit-af-interface",
                    "R1(config-router-af)# topology base",
                    "R1(config-router-af-topology)# variance 2",
                    "R1(config-router-af-topology)# exit-af-topology",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Nama `KAMPUS` hanya berlaku lokal. Yang harus sama antar tetangga adalah nomor di `autonomous-system`. Perintah `eigrp upgrade-cli` mengubah konfigurasi classic menjadi named mode.",
                    en: "The name `KAMPUS` is local only. What must match between neighbors is the number after `autonomous-system`. The `eigrp upgrade-cli` command converts a classic configuration to named mode.",
                  },
                },
              ],
            },
            {
              title: { id: "Variance, summary, dan stub", en: "Variance, summaries, and stub" },
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      id: "**Variance** mengaktifkan unequal-cost load balancing. Dengan `variance 2`, jalur ikut dipakai jika metric-nya kurang dari 2 x FD **dan** jalur itu feasible successor. Trafik dibagi sebanding dengan metric.",
                      en: "**Variance** enables unequal-cost load balancing. With `variance 2`, a path is used if its metric is below 2 x FD **and** it is a feasible successor. Traffic is shared in proportion to the metric.",
                    },
                    {
                      id: "**Summary** bisa dibuat di interface mana pun. Router otomatis memasang rute ke **Null0** dengan AD 5 untuk mencegah loop.",
                      en: "A **summary** can be created on any interface. The router automatically installs a route to **Null0** with AD 5 to prevent loops.",
                    },
                    {
                      id: "**Stub** memberi tahu tetangga bahwa router ini bukan jalur transit, sehingga tetangga tidak mengirim query kepadanya. Default-nya hanya mengiklankan rute connected dan summary.",
                      en: "**Stub** tells neighbors that this router is not a transit path, so they do not send it queries. By default it advertises only connected and summary routes.",
                    },
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Summary dan stub di router cabang", en: "Summary and stub on a branch router" },
                  code: [
                    "R4(config)# router eigrp KAMPUS",
                    "R4(config-router)# address-family ipv4 unicast autonomous-system 100",
                    "R4(config-router-af)# eigrp stub connected summary",
                    "R4(config-router-af)# af-interface GigabitEthernet0/0/0",
                    "R4(config-router-af-interface)# summary-address 172.16.40.0 255.255.254.0",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "**Stuck-in-active (SIA)** terjadi jika jawaban query tidak datang sampai active timer habis (default 3 menit), lalu tetangga diputus. Stub dan summary mengurangi risikonya karena **membatasi jangkauan query**.",
                    en: "**Stuck-in-active (SIA)** happens when a query reply does not arrive before the active timer expires (3 minutes by default), and the neighbor is then reset. Stub and summaries reduce the risk by **limiting how far queries travel**.",
                  },
                },
              ],
            },
            {
              title: { id: "Troubleshooting EIGRP", en: "Troubleshooting EIGRP" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Gejala dan penyebab", en: "Symptoms and causes" },
                  head: [
                    { id: "Gejala", en: "Symptom" },
                    { id: "Penyebab yang sering", en: "Common cause" },
                  ],
                  rows: [
                    [
                      { id: "Tidak ada tetangga", en: "No neighbors" },
                      {
                        id: "Nomor AS, K-value, subnet, atau passive interface",
                        en: "AS number, K values, subnet, or a passive interface",
                      },
                    ],
                    [
                      { id: "Log `K-value mismatch`", en: "The `K-value mismatch` log" },
                      { id: "Perintah `metric weights` berbeda", en: "Different `metric weights`" },
                    ],
                    [
                      { id: "Tetangga naik turun", en: "Neighbors flap" },
                      {
                        id: "Unicast atau multicast hanya lolos satu arah",
                        en: "Unicast or multicast passes in one direction only",
                      },
                    ],
                    [
                      { id: "Rute cabang lain tidak muncul di DMVPN", en: "Other branch routes missing in DMVPN" },
                      { id: "Split horizon di tunnel hub", en: "Split horizon on the hub tunnel" },
                    ],
                    [
                      { id: "Rute tidak masuk ke tabel", en: "A route is not installed" },
                      {
                        id: "Router ID ganda (rute eksternal) atau AD kalah",
                        en: "Duplicate router ID (external routes) or a losing AD",
                      },
                    ],
                  ],
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show ip eigrp neighbors",
              note: {
                id: "Tetangga, hold time, SRTT, dan antrean (Q Cnt harus 0).",
                en: "Neighbors, hold time, SRTT, and queue (Q Cnt should be 0).",
              },
            },
            {
              cmd: "show ip eigrp topology",
              note: {
                id: "Successor dan feasible successor. Angka dalam kurung: FD atau metric jalur, lalu RD.",
                en: "Successors and feasible successors. In parentheses: the path metric, then the RD.",
              },
            },
            {
              cmd: "show ip eigrp topology all-links",
              note: {
                id: "Semua jalur, termasuk yang gagal feasibility condition.",
                en: "All paths, including those that fail the feasibility condition.",
              },
            },
            {
              cmd: "show ip route eigrp",
              note: {
                id: "Kode D untuk internal (AD 90) dan D EX untuk external (AD 170).",
                en: "Code D for internal (AD 90) and D EX for external (AD 170).",
              },
            },
            {
              cmd: "show ip eigrp interfaces detail",
              note: {
                id: "Timer, autentikasi, split horizon, dan status stub per interface.",
                en: "Timers, authentication, split horizon, and stub status per interface.",
              },
            },
            {
              cmd: "show ip protocols",
              note: {
                id: "Nomor AS, K-value, variance, router ID, dan passive interface.",
                en: "AS number, K values, variance, router ID, and passive interfaces.",
              },
            },
            {
              cmd: "show eigrp address-family ipv4 events",
              note: {
                id: "Riwayat perubahan rute dan query untuk mencari penyebab SIA.",
                en: "History of route changes and queries, for tracing SIA causes.",
              },
            },
          ],
          takeaways: [
            {
              id: "Feasible successor: RD tetangga harus lebih kecil dari FD router ini.",
              en: "Feasible successor: the neighbor's RD must be lower than this router's FD.",
            },
            {
              id: "Nomor AS dan K-value harus sama; timer tidak harus sama.",
              en: "AS numbers and K values must match; timers need not.",
            },
            {
              id: "Ubah delay untuk mengarahkan jalur, bukan bandwidth.",
              en: "Change delay to steer paths, not bandwidth.",
            },
            {
              id: "Variance hanya memakai jalur yang menjadi feasible successor.",
              en: "Variance uses only paths that are feasible successors.",
            },
            {
              id: "Stub di cabang dan summary di distribusi membatasi query dan mencegah SIA.",
              en: "Stub at branches and summaries at distribution limit queries and prevent SIA.",
            },
          ],
          lab: {
            title: {
              id: "EIGRP named mode dengan cadangan, variance, dan stub",
              en: "EIGRP named mode with a backup, variance, and stub",
            },
            goal: {
              id: "R1 mencapai LAN cabang di R4 lewat R2 (successor) atau R3 (feasible successor). Delay di link R1 ke R3 dinaikkan agar R2 lebih disukai, dan variance 2 membuat kedua jalur dipakai. R4 adalah stub yang meringkas dua LAN menjadi 172.16.40.0/23.",
              en: "R1 reaches the branch LANs on R4 through R2 (successor) or R3 (feasible successor). A higher delay on the R1 to R3 link makes R2 preferred, and variance 2 puts both paths to use. R4 is a stub that summarizes two LANs into 172.16.40.0/23.",
            },
            topology: {
              height: 400,
              nodes: [
                {
                  name: "R1",
                  type: "router",
                  x: 110,
                  y: 200,
                  notes: ["LAN 172.16.1.0/24", "Variance 2"],
                },
                {
                  name: "R2",
                  type: "router",
                  x: 400,
                  y: 75,
                  notes: ["Successor"],
                },
                {
                  name: "R3",
                  type: "router",
                  x: 400,
                  y: 325,
                  notes: ["Feasible successor"],
                },
                {
                  name: "R4",
                  type: "router",
                  x: 680,
                  y: 200,
                  notes: ["Stub", "172.16.40.0/23"],
                },
              ],
              links: [
                {
                  a: "R1",
                  b: "R2",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "10.2.12.0/30",
                },
                {
                  a: "R1",
                  b: "R3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                  net: "10.2.13.0/30",
                },
                {
                  a: "R2",
                  b: "R4",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                  net: "10.2.24.0/30",
                },
                {
                  a: "R3",
                  b: "R4",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/1",
                  net: "10.2.34.0/30",
                },
              ],
              zones: [
                {
                  x: 10,
                  y: 8,
                  w: 780,
                  h: 384,
                  label: { id: "EIGRP AS 100", en: "EIGRP AS 100" },
                },
              ],
            },
            configs: [
              {
                device: "R1",
                code: [
                  "hostname R1",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.3.1 255.255.255.255",
                  "!",
                  "interface Loopback10",
                  " description LAN 10",
                  " ip address 172.16.1.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R2",
                  " ip address 10.2.12.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3, higher delay",
                  " ip address 10.2.13.1 255.255.255.252",
                  " delay 2",
                  " no shutdown",
                  "!",
                  "router eigrp KAMPUS",
                  " address-family ipv4 unicast autonomous-system 100",
                  "  af-interface default",
                  "   authentication mode hmac-sha-256 KunciLab",
                  "  exit-af-interface",
                  "  af-interface Loopback10",
                  "   passive-interface",
                  "  exit-af-interface",
                  "  topology base",
                  "   variance 2",
                  "  exit-af-topology",
                  "  eigrp router-id 10.255.3.1",
                  "  network 10.0.0.0",
                  "  network 172.16.0.0",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "R2",
                code: [
                  "hostname R2",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.3.2 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 10.2.12.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R4",
                  " ip address 10.2.24.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router eigrp KAMPUS",
                  " address-family ipv4 unicast autonomous-system 100",
                  "  af-interface default",
                  "   authentication mode hmac-sha-256 KunciLab",
                  "  exit-af-interface",
                  "  topology base",
                  "  exit-af-topology",
                  "  eigrp router-id 10.255.3.2",
                  "  network 10.0.0.0",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "R3",
                code: [
                  "hostname R3",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.3.3 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R1",
                  " ip address 10.2.13.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R4",
                  " ip address 10.2.34.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router eigrp KAMPUS",
                  " address-family ipv4 unicast autonomous-system 100",
                  "  af-interface default",
                  "   authentication mode hmac-sha-256 KunciLab",
                  "  exit-af-interface",
                  "  topology base",
                  "  exit-af-topology",
                  "  eigrp router-id 10.255.3.3",
                  "  network 10.0.0.0",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "R4",
                code: [
                  "hostname R4",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.3.4 255.255.255.255",
                  "!",
                  "interface Loopback40",
                  " description LAN 40",
                  " ip address 172.16.40.1 255.255.255.0",
                  "!",
                  "interface Loopback41",
                  " description LAN 41",
                  " ip address 172.16.41.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To R2",
                  " ip address 10.2.24.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To R3",
                  " ip address 10.2.34.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router eigrp KAMPUS",
                  " address-family ipv4 unicast autonomous-system 100",
                  "  af-interface default",
                  "   authentication mode hmac-sha-256 KunciLab",
                  "  exit-af-interface",
                  "  af-interface Loopback40",
                  "   passive-interface",
                  "  exit-af-interface",
                  "  af-interface Loopback41",
                  "   passive-interface",
                  "  exit-af-interface",
                  "  af-interface GigabitEthernet0/0/0",
                  "   summary-address 172.16.40.0 255.255.254.0",
                  "  exit-af-interface",
                  "  af-interface GigabitEthernet0/0/1",
                  "   summary-address 172.16.40.0 255.255.254.0",
                  "  exit-af-interface",
                  "  topology base",
                  "  exit-af-topology",
                  "  eigrp router-id 10.255.3.4",
                  "  network 10.0.0.0",
                  "  network 172.16.0.0",
                  "  eigrp stub connected summary",
                  " exit-address-family",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show ip eigrp neighbors detail` di R2 menampilkan R4 sebagai stub peer.",
                en: "`show ip eigrp neighbors detail` on R2 shows R4 as a stub peer.",
              },
              {
                id: "`show ip eigrp topology 172.16.40.0/23` di R1 menampilkan dua jalur. RD dari R3 lebih kecil dari FD, sehingga R3 menjadi feasible successor.",
                en: "`show ip eigrp topology 172.16.40.0/23` on R1 shows two paths. R3's RD is lower than the FD, so R3 is a feasible successor.",
              },
              {
                id: "`show ip route 172.16.40.0` di R1 menampilkan kedua next hop. Hapus `variance 2`, dan hanya 10.2.12.2 yang tersisa.",
                en: "`show ip route 172.16.40.0` on R1 shows both next hops. Remove `variance 2` and only 10.2.12.2 remains.",
              },
              {
                id: "Jalankan `ping 172.16.40.1 source Loopback10 repeat 1000` dari R1, lalu matikan Gi0/0/0 di R1. Hampir tidak ada paket yang hilang.",
                en: "Run `ping 172.16.40.1 source Loopback10 repeat 1000` from R1, then shut down Gi0/0/0 on R1. Almost no packets are lost.",
              },
              {
                id: "Hapus perintah stub di R4 dan matikan Gi0/0/0 di R1. R1 kini mencapai loopback R2 (10.255.3.2) lewat R3 dan R4, karena cabang menjadi jalur transit. Dengan stub, rute itu hilang.",
                en: "Remove the stub command on R4 and shut down Gi0/0/0 on R1. R1 now reaches R2's loopback (10.255.3.2) through R3 and R4, because the branch has become a transit path. With stub, that route disappears.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Dua router EIGRP memakai hello 5 dan 10 detik, dengan AS dan K-value yang sama. Apa yang terjadi?",
                en: "Two EIGRP routers use hello intervals of 5 and 10 seconds, with the same AS and K values. What happens?",
              },
              options: [
                { id: "Gagal karena hello harus sama", en: "They fail because hellos must match" },
                { id: "Keduanya memakai nilai 10 detik", en: "Both switch to 10 seconds" },
                { id: "Adjacency hanya terbentuk satu arah", en: "The adjacency forms in one direction only" },
                { id: "Tetap menjadi tetangga", en: "They still become neighbors" },
              ],
              answer: 3,
              why: {
                id: "Hold time dikirim di dalam hello dan dipakai oleh tetangga. Pastikan hold time tetap lebih besar dari hello interval.",
                en: "The hold time travels in the hello and the neighbor uses it. Just keep the hold time larger than the hello interval.",
              },
            },
            {
              q: {
                id: "Multicast dan IP protocol mana yang dipakai EIGRP untuk IPv4?",
                en: "Which multicast address and IP protocol does EIGRP use for IPv4?",
              },
              options: [
                { id: "224.0.0.18 dan protocol 112", en: "224.0.0.18 and protocol 112" },
                { id: "224.0.0.9 dan UDP 520", en: "224.0.0.9 and UDP 520" },
                { id: "224.0.0.5 dan protocol 89", en: "224.0.0.5 and protocol 89" },
                { id: "224.0.0.10 dan protocol 88", en: "224.0.0.10 and protocol 88" },
              ],
              answer: 3,
              why: {
                id: "224.0.0.5 dipakai OSPF, 224.0.0.9 dipakai RIPv2, dan 224.0.0.18 dipakai VRRP. ACL harus mengizinkan protocol 88.",
                en: "224.0.0.5 is OSPF, 224.0.0.9 is RIPv2, and 224.0.0.18 is VRRP. ACLs must permit protocol 88.",
              },
            },
            {
              q: {
                id: "Dengan K-value default, komponen apa yang menentukan metric EIGRP?",
                en: "With default K values, which components decide the EIGRP metric?",
              },
              options: [
                { id: "Total bandwidth dan delay terkecil", en: "Total bandwidth and lowest delay" },
                { id: "Load dan MTU terkecil", en: "Load and lowest MTU" },
                { id: "Bandwidth terkecil dan total delay", en: "Lowest bandwidth and total delay" },
                { id: "Jumlah hop dan reliability", en: "Hop count and reliability" },
              ],
              answer: 2,
              why: {
                id: "Hanya K1 dan K3 yang bernilai 1. MTU dikirim bersama rute, tetapi tidak dipakai di perhitungan.",
                en: "Only K1 and K3 are set to 1. The MTU is carried with the route but is not used in the calculation.",
              },
            },
            {
              q: {
                id: "Bandwidth terkecil 10000 kbps dan total delay 1000 mikrodetik. Berapa metric classic-nya?",
                en: "The lowest bandwidth is 10000 kbps and the total delay is 1000 microseconds. What is the classic metric?",
              },
              options: [
                { id: "281600", en: "281600" },
                { id: "256000", en: "256000" },
                { id: "28160", en: "28160" },
                { id: "512000", en: "512000" },
              ],
              answer: 0,
              why: {
                id: "10^7 / 10000 = 1000, delay = 100 puluhan mikrodetik, jadi 256 x 1100 = 281600.",
                en: "10^7 / 10000 = 1000, and the delay is 100 tens of microseconds, so 256 x 1100 = 281600.",
              },
            },
            {
              q: {
                id: "FD router adalah 5000. Jalur lewat R3 bernilai total 7000 dengan RD 5200. Apa status R3?",
                en: "A router's FD is 5000. The path through R3 has a total of 7000 and an RD of 5200. What is R3's status?",
              },
              options: [
                {
                  id: "Bukan feasible successor karena RD melebihi FD",
                  en: "Not a feasible successor, because the RD exceeds the FD",
                },
                {
                  id: "Feasible successor karena total di bawah 2 x FD",
                  en: "A feasible successor, because the total is below 2 x FD",
                },
                { id: "Successor karena punya jalur alternatif", en: "The successor, because it has an alternate path" },
                { id: "Tetangga yang ditolak karena metric berbeda", en: "A rejected neighbor, because the metrics differ" },
              ],
              answer: 0,
              why: {
                id: "Yang diperiksa adalah RD, bukan total. RD 5200 berarti R3 mungkin melewati router ini sendiri, sehingga ada risiko loop.",
                en: "The check uses the RD, not the total. An RD of 5200 means R3 might route through this very router, so a loop is possible.",
              },
            },
            {
              q: {
                id: "Apa yang dilakukan router saat successor hilang dan tidak ada feasible successor?",
                en: "What does a router do when the successor is lost and there is no feasible successor?",
              },
              options: [
                { id: "Menunggu update berkala berikutnya", en: "Waits for the next periodic update" },
                { id: "Memakai jalur dengan RD terbesar", en: "Uses the path with the highest RD" },
                { id: "Mengirim query ke tetangga", en: "Sends queries to its neighbors" },
                { id: "Menghitung ulang SPF di area itu", en: "Reruns SPF for the area" },
              ],
              answer: 2,
              why: {
                id: "Rute masuk ke state active sampai semua tetangga menjawab. EIGRP tidak mengirim update berkala.",
                en: "The route goes active until every neighbor replies. EIGRP does not send periodic updates.",
              },
            },
            {
              q: {
                id: "Huruf P di `show ip eigrp topology` berarti apa?",
                en: "What does the letter P mean in `show ip eigrp topology`?",
              },
              options: [
                { id: "Rute ditahan karena bermasalah", en: "The route is on hold because of a problem" },
                { id: "Rute stabil dan siap dipakai", en: "The route is stable and usable" },
                { id: "Rute diterima dari passive interface", en: "The route came from a passive interface" },
                { id: "Rute sedang mengirim query", en: "The route is sending queries" },
              ],
              answer: 1,
              why: {
                id: "P berarti passive. Yang perlu dicurigai adalah A (active) yang bertahan lama.",
                en: "P means passive. The one to worry about is A (active) that lasts a long time.",
              },
            },
            {
              q: {
                id: "`variance 3` sudah dipasang, tetapi jalur kedua dengan metric 2 x FD tidak dipakai. Mengapa?",
                en: "`variance 3` is set, but a second path with a metric of 2 x FD is not used. Why?",
              },
              options: [
                { id: "Jalur itu bukan feasible successor", en: "The path is not a feasible successor" },
                { id: "Jalur kedua harus punya metric yang sama", en: "The second path must have an equal metric" },
                { id: "Variance hanya berlaku untuk rute OSPF", en: "Variance applies only to OSPF routes" },
                { id: "Variance maksimal di EIGRP adalah 2", en: "The maximum variance in EIGRP is 2" },
              ],
              answer: 0,
              why: {
                id: "Variance tidak mengabaikan feasibility condition. Periksa RD jalur itu dengan `show ip eigrp topology all-links`.",
                en: "Variance does not bypass the feasibility condition. Check that path's RD with `show ip eigrp topology all-links`.",
              },
            },
            {
              q: {
                id: "Router cabang punya dua uplink dan tidak boleh menjadi jalur transit. Fitur mana yang paling tepat?",
                en: "A branch router has two uplinks and must not become a transit path. Which feature fits best?",
              },
              options: [
                { id: "Split horizon dimatikan", en: "Disabling split horizon" },
                { id: "Passive interface di kedua uplink", en: "Passive interface on both uplinks" },
                { id: "EIGRP stub", en: "EIGRP stub" },
                { id: "Variance", en: "Variance" },
              ],
              answer: 2,
              why: {
                id: "Stub juga menghentikan query ke cabang itu. Passive interface di uplink justru memutus adjacency.",
                en: "Stub also stops queries to that branch. A passive interface on the uplinks would drop the adjacency.",
              },
            },
            {
              q: {
                id: "Rute apa yang diiklankan router dengan `eigrp stub` tanpa opsi tambahan?",
                en: "Which routes does a router advertise with plain `eigrp stub` and no options?",
              },
              options: [
                { id: "Semua rute yang dipelajari", en: "All learned routes" },
                { id: "Connected dan summary", en: "Connected and summary" },
                { id: "Static dan redistributed", en: "Static and redistributed" },
                { id: "Hanya default route", en: "Only a default route" },
              ],
              answer: 1,
              why: {
                id: "Tambahkan kata static atau redistributed jika dibutuhkan. Opsi receive-only tidak mengiklankan rute apa pun.",
                en: "Add the static or redistributed keyword when needed. The receive-only option advertises nothing.",
              },
            },
            {
              q: {
                id: "Mengapa EIGRP memasang rute summary ke Null0 secara otomatis?",
                en: "Why does EIGRP install a summary route to Null0 automatically?",
              },
              options: [
                { id: "Memblokir semua trafik ke subnet anggota", en: "To block all traffic to the member subnets" },
                { id: "Menurunkan metric rute summary", en: "To lower the metric of the summary route" },
                { id: "Mencegah loop untuk subnet yang tidak ada", en: "To prevent loops for subnets that do not exist" },
                { id: "Mematikan split horizon di interface", en: "To disable split horizon on the interface" },
              ],
              answer: 2,
              why: {
                id: "Rute itu punya AD 5 dan hanya ada di router yang membuat summary. Subnet anggota tetap menang karena lebih spesifik.",
                en: "It has AD 5 and exists only on the summarizing router. Member subnets still win because they are more specific.",
              },
            },
            {
              q: {
                id: "Apa yang membatasi jangkauan query EIGRP di jaringan besar?",
                en: "What limits how far EIGRP queries travel in a large network?",
              },
              options: [
                { id: "Nomor AS yang lebih tinggi", en: "Higher AS numbers" },
                { id: "Autentikasi HMAC-SHA-256", en: "HMAC-SHA-256 authentication" },
                { id: "Hello interval yang lebih pendek", en: "Shorter hello intervals" },
                { id: "Summary route dan router stub", en: "Summary routes and stub routers" },
              ],
              answer: 3,
              why: {
                id: "Router yang hanya mengenal summary langsung menjawab query untuk subnet spesifik, sehingga query tidak diteruskan lebih jauh.",
                en: "A router that knows only the summary answers a query for a specific subnet immediately, so the query goes no further.",
              },
            },
            {
              q: {
                id: "Log menampilkan \"stuck in active\" untuk satu rute. Apa artinya?",
                en: "The log shows \"stuck in active\" for a route. What does it mean?",
              },
              options: [
                { id: "Dua router memakai hostname yang sama", en: "Two routers use the same hostname" },
                { id: "Ada tetangga yang tidak menjawab query tepat waktu", en: "A neighbor did not answer a query in time" },
                { id: "Interface tidak bisa keluar dari status up", en: "An interface cannot leave the up state" },
                { id: "Rute berhasil dipasang terlalu cepat", en: "The route was installed too quickly" },
              ],
              answer: 1,
              why: {
                id: "Penyebabnya sering link yang padat, CPU tinggi, atau query yang menyebar terlalu jauh. Mulai dari tetangga yang belum menjawab.",
                en: "Common causes are congested links, high CPU, or queries that spread too far. Start with the neighbor that has not replied.",
              },
            },
            {
              q: { id: "Apa keuntungan wide metric di named mode?", en: "What is the benefit of wide metrics in named mode?" },
              options: [
                { id: "Mempercepat hello menjadi 1 detik", en: "Speeding hellos up to 1 second" },
                { id: "Mengubah EIGRP menjadi link-state", en: "Turning EIGRP into a link-state protocol" },
                { id: "Menghapus kebutuhan nomor AS", en: "Removing the need for an AS number" },
                { id: "Membedakan link 10 Gbps dan 100 Gbps", en: "Telling 10 Gbps and 100 Gbps links apart" },
              ],
              answer: 3,
              why: {
                id: "Rumus classic membulatkan delay ke puluhan mikrodetik, sehingga link yang sangat cepat terlihat sama.",
                en: "The classic formula rounds delay to tens of microseconds, so very fast links look the same.",
              },
            },
            {
              q: {
                id: "R1 memakai `router eigrp KAMPUS` dan R2 memakai `router eigrp CABANG`, keduanya dengan autonomous-system 100. Apakah mereka bisa bertetangga?",
                en: "R1 uses `router eigrp KAMPUS` and R2 uses `router eigrp CABANG`, both with autonomous-system 100. Can they be neighbors?",
              },
              options: [
                {
                  id: "Tidak, karena named mode butuh AS yang berbeda",
                  en: "No, because named mode needs different AS numbers",
                },
                { id: "Tidak, karena nama harus sama", en: "No, because the names must match" },
                { id: "Ya, tetapi hanya untuk IPv6", en: "Yes, but only for IPv6" },
                { id: "Ya, karena nama hanya berlaku lokal", en: "Yes, because the name is local only" },
              ],
              answer: 3,
              why: {
                id: "Yang diperiksa di paket hello adalah nomor AS. Router named mode juga bisa bertetangga dengan router classic mode.",
                en: "Hellos carry and check the AS number. A named mode router can also be a neighbor of a classic mode router.",
              },
            },
            {
              q: {
                id: "Anda ingin trafik lebih memilih R2 daripada R3 tanpa memengaruhi QoS. Apa yang sebaiknya diubah?",
                en: "You want traffic to prefer R2 over R3 without affecting QoS. What should you change?",
              },
              options: [
                { id: "Delay di interface menuju R3", en: "The delay on the interface toward R3" },
                { id: "K-value di router ini saja", en: "The K values on this router only" },
                { id: "MTU di interface menuju R2", en: "The MTU on the interface toward R2" },
                { id: "Bandwidth di interface menuju R3", en: "The bandwidth on the interface toward R3" },
              ],
              answer: 0,
              why: {
                id: "Bandwidth juga dipakai QoS dan membatasi porsi trafik EIGRP. Mengubah K-value di satu router memutus tetangganya.",
                en: "Bandwidth is also used by QoS and by the EIGRP bandwidth limit. Changing K values on one router drops its neighbors.",
              },
            },
            {
              q: {
                id: "Apa arti `D EX` dan angka 170 di routing table?",
                en: "What do `D EX` and the number 170 mean in the routing table?",
              },
              options: [
                { id: "Rute EIGRP dengan 170 hop", en: "An EIGRP route 170 hops away" },
                { id: "Rute EIGRP hasil redistribution", en: "An EIGRP route from redistribution" },
                { id: "Rute EIGRP yang sudah kedaluwarsa", en: "An EIGRP route that expired" },
                { id: "Rute EIGRP dari router stub", en: "An EIGRP route from a stub router" },
              ],
              answer: 1,
              why: {
                id: "Rute eksternal diberi AD lebih tinggi agar rute internal dari protokol lain, seperti OSPF, lebih dipercaya.",
                en: "External routes get a higher AD so that internal routes from other protocols, such as OSPF, are trusted more.",
              },
            },
            {
              q: {
                id: "`passive-interface GigabitEthernet0/0/1` dipasang di EIGRP. Apa efeknya?",
                en: "`passive-interface GigabitEthernet0/0/1` is configured in EIGRP. What is the effect?",
              },
              options: [
                {
                  id: "Tidak ada tetangga, tetapi subnet-nya diiklankan",
                  en: "No neighbors form, but the subnet is advertised",
                },
                { id: "Tetangga terbentuk hanya lewat unicast", en: "Neighbors form through unicast only" },
                { id: "Tetangga terbentuk, tetapi subnet-nya disembunyikan", en: "Neighbors form, but the subnet is hidden" },
                { id: "Interface menerima rute tanpa mengirim", en: "The interface receives routes without sending" },
              ],
              answer: 0,
              why: {
                id: "Router berhenti mengirim hello di interface itu, sehingga adjacency tidak bisa terbentuk ke arah mana pun.",
                en: "The router stops sending hellos on that interface, so no adjacency can form in either direction.",
              },
            },
            {
              q: {
                id: "`show ip eigrp topology` menampilkan `via 10.2.13.2 (3328/3072)`. Angka mana yang merupakan reported distance?",
                en: "`show ip eigrp topology` shows `via 10.2.13.2 (3328/3072)`. Which number is the reported distance?",
              },
              options: [
                { id: "256, selisih keduanya", en: "256, the difference" },
                { id: "3072", en: "3072" },
                { id: "3328", en: "3328" },
                { id: "6400, jumlah keduanya", en: "6400, the sum" },
              ],
              answer: 1,
              why: {
                id: "Angka pertama adalah metric total dari router ini. Angka kedua adalah metric yang dilaporkan tetangga.",
                en: "The first number is the total metric from this router. The second is the metric the neighbor reported.",
              },
            },
            {
              q: {
                id: "Router mengiklankan 172.16.40.0/23 lewat `summary-address`, tetapi subnet anggotanya semua down. Apa yang terjadi?",
                en: "A router advertises 172.16.40.0/23 with `summary-address`, but every member subnet is down. What happens?",
              },
              options: [
                { id: "Summary berubah menjadi default route", en: "The summary becomes a default route" },
                { id: "Router menghapus konfigurasi summary", en: "The router deletes the summary configuration" },
                { id: "Summary berhenti diiklankan", en: "The summary is no longer advertised" },
                { id: "Summary tetap diiklankan selamanya", en: "The summary is advertised forever" },
              ],
              answer: 2,
              why: {
                id: "Summary EIGRP hanya ada selama minimal satu subnet yang lebih spesifik ada di tabel topology.",
                en: "An EIGRP summary exists only while at least one more specific subnet is in the topology table.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "ccie",
      name: "CCIE",
      exam: "Enterprise Infrastructure v1.1 Lab",
      title: { id: "CCIE Enterprise Infrastructure", en: "CCIE Enterprise Infrastructure" },
      summary: {
        id: "Desain dan operasi jaringan enterprise kompleks: routing lanjut, SD-Access, SD-WAN, transport, dan telemetry.",
        en: "Designing and operating complex enterprise networks: advanced routing, SD-Access, SD-WAN, transport, and telemetry.",
      },
      note: {
        id: "Cisco kini memakai nama baru untuk komponen SD-WAN: **vManage** menjadi SD-WAN Manager, **vSmart** menjadi Controller, dan **vBond** menjadi Validator. DNA Center kini bernama **Catalyst Center**. Kedua nama masih sering muncul di dokumentasi dan CLI.",
        en: "Cisco now uses new names for SD-WAN components: **vManage** is SD-WAN Manager, **vSmart** is Controller, and **vBond** is Validator. DNA Center is now **Catalyst Center**. Both sets of names still appear in documentation and the CLI.",
      },
      chapters: [
        {
          id: "ccie-1",
          title: { id: "Advanced Switched dan Routed Infrastructure", en: "Advanced Switched and Routed Infrastructure" },
          summary: {
            id: "MEC dan tuning STP, MPLS L3VPN dan segment routing, redistribution yang bebas loop, dan kebijakan BGP tingkat lanjut.",
            en: "MEC and STP tuning, MPLS L3VPN and segment routing, loop-free redistribution, and advanced BGP policy.",
          },
          sections: [
            {
              title: { id: "MEC dan tuning STP", en: "MEC and STP tuning" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Multichassis EtherChannel (MEC)** menghubungkan satu switch ke dua chassis yang tampil sebagai satu perangkat (StackWise Virtual). Risiko utamanya adalah **dual-active**: jika StackWise Virtual Link putus, kedua chassis merasa aktif. Deteksi dengan **fast hello** atau **ePAgP**; chassis yang sebelumnya aktif masuk **recovery mode** dan mematikan port-nya.",
                    en: "**Multichassis EtherChannel (MEC)** connects one switch to two chassis that act as one device (StackWise Virtual). Its main risk is **dual-active**: if the StackWise Virtual Link breaks, both chassis believe they are active. Detect it with **fast hello** or **ePAgP**; the previously active chassis enters **recovery mode** and shuts its ports.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Cara memengaruhi topologi STP", en: "Ways to influence the STP topology" },
                  head: [
                    { id: "Parameter", en: "Parameter" },
                    { id: "Diterapkan di", en: "Applied on" },
                    { id: "Efek", en: "Effect" },
                  ],
                  rows: [
                    [
                      { id: "Bridge priority", en: "Bridge priority" },
                      { id: "Seluruh switch", en: "The whole switch" },
                      { id: "Menentukan root", en: "Decides the root" },
                    ],
                    [
                      { id: "Port cost", en: "Port cost" },
                      { id: "Switch lokal", en: "The local switch" },
                      { id: "Memilih root port switch itu sendiri", en: "Selects that switch's own root port" },
                    ],
                    [
                      { id: "Port priority", en: "Port priority" },
                      { id: "Switch hulu (dekat root)", en: "The upstream switch (near the root)" },
                      {
                        id: "Memengaruhi root port switch hilir pada link paralel",
                        en: "Influences the downstream switch's root port on parallel links",
                      },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Urutan pemilihan root port: root bridge ID terendah, **path cost** terendah, bridge ID pengirim terendah, lalu **port ID pengirim** terendah. Karena itu port priority harus diubah di sisi pengirim.",
                    en: "The root port tie-break order is lowest root bridge ID, lowest **path cost**, lowest sender bridge ID, then lowest **sender port ID**. That is why port priority must be changed on the sending side.",
                  },
                },
              ],
            },
            {
              title: { id: "MPLS L3VPN dan segment routing", en: "MPLS L3VPN and segment routing" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Pada MPLS L3VPN, router **PE** menyimpan VRF pelanggan, router **P** hanya menukar label. Paket membawa dua label: **transport label** (luar) menuju loopback PE tujuan, dan **VPN label** (dalam) yang menunjuk VRF atau next hop. **PHP** membuat router P terakhir membuang label luar.",
                    en: "In MPLS L3VPN, **PE** routers hold customer VRFs and **P** routers only swap labels. Packets carry two labels: the **transport label** (outer) toward the egress PE loopback, and the **VPN label** (inner) that identifies the VRF or next hop. **PHP** makes the last P router pop the outer label.",
                  },
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "**RD** membuat prefix pelanggan unik (VPNv4). **RT** menentukan VRF mana yang mengimpor rute itu.",
                      en: "The **RD** makes customer prefixes unique (VPNv4). The **RT** decides which VRFs import the route.",
                    },
                    {
                      id: "Loopback PE harus diiklankan sebagai **/32** tanpa summarization agar LSP tidak terputus.",
                      en: "PE loopbacks must be advertised as **/32** without summarization, or the LSP breaks.",
                    },
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**Segment Routing (SR-MPLS)** membagikan label lewat IGP, sehingga LDP tidak lagi dibutuhkan. **Prefix SID** (global, dari SRGB default 16000-23999) mewakili sebuah node, dan **adjacency SID** (lokal) mewakili satu link. **TI-LFA** menghitung jalur cadangan di bawah 50 ms untuk topologi apa pun yang masih terhubung.",
                    en: "**Segment Routing (SR-MPLS)** distributes labels through the IGP, so LDP is no longer needed. A **prefix SID** (global, from the default SRGB 16000-23999) represents a node, and an **adjacency SID** (local) represents one link. **TI-LFA** computes backup paths under 50 ms for any topology that stays connected.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "PE: VRF, MP-BGP VPNv4, dan SR di OSPF", en: "PE: VRF, MP-BGP VPNv4, and SR in OSPF" },
                  code: [
                    "PE1(config)# vrf definition CUST-A",
                    "PE1(config-vrf)# rd 65000:10",
                    "PE1(config-vrf)# address-family ipv4",
                    "PE1(config-vrf-af)# route-target export 65000:10",
                    "PE1(config-vrf-af)# route-target import 65000:10",
                    "!",
                    "PE1(config)# segment-routing mpls",
                    "PE1(config-srmpls)# connected-prefix-sid-map",
                    "PE1(config-srmpls-conn)# address-family ipv4",
                    "PE1(config-srmpls-conn-af)# 10.255.0.1/32 index 1 range 1",
                    "PE1(config)# router ospf 1",
                    "PE1(config-router)# segment-routing mpls",
                    "!",
                    "PE1(config)# router bgp 65000",
                    "PE1(config-router)# neighbor 10.255.0.2 remote-as 65000",
                    "PE1(config-router)# neighbor 10.255.0.2 update-source Loopback0",
                    "PE1(config-router)# address-family vpnv4",
                    "PE1(config-router-af)# neighbor 10.255.0.2 activate",
                    "PE1(config-router-af)# neighbor 10.255.0.2 send-community extended",
                    "PE1(config-router)# address-family ipv4 vrf CUST-A",
                    "PE1(config-router-af)# neighbor 192.168.1.2 remote-as 65101",
                    "PE1(config-router-af)# neighbor 192.168.1.2 activate",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Matriks redistribution", en: "The redistribution matrix" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Perilaku default saat redistribusi di IOS XE", en: "Default redistribution behavior in IOS XE" },
                  head: [
                    { id: "Ke", en: "Into" },
                    { id: "Metric awal", en: "Seed metric" },
                    { id: "Yang wajib diingat", en: "What to remember" },
                  ],
                  rows: [
                    [
                      { id: "OSPF", en: "OSPF" },
                      { id: "20 (dari BGP: 1), E2", en: "20 (from BGP: 1), E2" },
                      {
                        id: "Tanpa `subnets`, IOS lama hanya membawa prefix classful",
                        en: "Without `subnets`, older IOS carries classful prefixes only",
                      },
                    ],
                    [
                      { id: "EIGRP", en: "EIGRP" },
                      { id: "Tak terhingga", en: "Infinity" },
                      {
                        id: "Metric wajib diisi, kecuali dari connected, static, atau EIGRP lain",
                        en: "Metric required, except from connected, static, or another EIGRP",
                      },
                    ],
                    [
                      { id: "RIP", en: "RIP" },
                      { id: "Tak terhingga", en: "Infinity" },
                      { id: "Metric wajib diisi", en: "Metric required" },
                    ],
                    [
                      { id: "BGP", en: "BGP" },
                      { id: "Metric IGP disalin ke MED", en: "IGP metric copied to MED" },
                      {
                        id: "OSPF ke BGP hanya membawa rute internal secara default",
                        en: "OSPF into BGP carries internal routes only by default",
                      },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Redistribution dua arah di **dua titik** bisa membuat rute kembali ke domain asalnya dengan AD yang lebih baik, sehingga terjadi loop atau jalur suboptimal. Obat standarnya adalah **route tag**: beri tag saat rute masuk, lalu tolak tag itu di arah balik.",
                    en: "Two-way redistribution at **two points** can send a route back to its original domain with a better AD, causing loops or suboptimal paths. The standard cure is a **route tag**: tag routes as they enter, then deny that tag in the opposite direction.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Mutual redistribution dengan route tag", en: "Mutual redistribution with route tags" },
                  code: [
                    "R1(config)# route-map EIGRP-TO-OSPF deny 10",
                    "R1(config-route-map)# match tag 110",
                    "R1(config)# route-map EIGRP-TO-OSPF permit 20",
                    "R1(config-route-map)# set tag 90",
                    "R1(config)# route-map OSPF-TO-EIGRP deny 10",
                    "R1(config-route-map)# match tag 90",
                    "R1(config)# route-map OSPF-TO-EIGRP permit 20",
                    "R1(config-route-map)# set tag 110",
                    "!",
                    "R1(config)# router ospf 1",
                    "R1(config-router)# redistribute eigrp 100 subnets route-map EIGRP-TO-OSPF",
                    "R1(config)# router eigrp 100",
                    "R1(config-router)# redistribute ospf 1 metric 1000000 10 255 1 1500 route-map OSPF-TO-EIGRP",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Kebijakan BGP tingkat lanjut", en: "Advanced BGP policy" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "iBGP tidak meneruskan rute iBGP ke tetangga iBGP lain, sehingga dibutuhkan full mesh, **route reflector (RR)**, atau **confederation**. RR mencegah loop dengan atribut **ORIGINATOR_ID** dan **CLUSTER_LIST**. RR hanya memantulkan best path, sehingga jalur lain tersembunyi; **BGP Add-Path** mengatasinya.",
                    en: "iBGP does not pass iBGP routes to other iBGP neighbors, so you need a full mesh, a **route reflector (RR)**, or a **confederation**. RRs prevent loops with the **ORIGINATOR_ID** and **CLUSTER_LIST** attributes. An RR reflects only its best path, which hides the others; **BGP Add-Path** solves this.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Community yang dikenal luas", en: "Well-known communities" },
                  head: [
                    { id: "Community", en: "Community" },
                    { id: "Arti", en: "Meaning" },
                  ],
                  rows: [
                    [
                      { id: "no-export", en: "no-export" },
                      {
                        id: "Jangan iklankan ke luar AS (atau confederation)",
                        en: "Do not advertise outside the AS (or confederation)",
                      },
                    ],
                    [
                      { id: "no-advertise", en: "no-advertise" },
                      { id: "Jangan iklankan ke tetangga mana pun", en: "Do not advertise to any neighbor" },
                    ],
                    [
                      { id: "local-as", en: "local-as" },
                      { id: "Jangan iklankan keluar dari sub-AS", en: "Do not advertise outside the sub-AS" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Filter, community, dan prepend", en: "Filtering, communities, and prepending" },
                  code: [
                    "R1(config)# ip prefix-list OUR-NETS seq 5 permit 192.0.2.0/24",
                    "R1(config)# ip as-path access-list 1 permit ^$",
                    "R1(config)# route-map TO-ISP2 permit 10",
                    "R1(config-route-map)# match ip address prefix-list OUR-NETS",
                    "R1(config-route-map)# match as-path 1",
                    "R1(config-route-map)# set as-path prepend 65001 65001 65001",
                    "R1(config-route-map)# set community 65020:80 additive",
                    "R1(config)# router bgp 65001",
                    "R1(config-router)# address-family ipv4",
                    "R1(config-router-af)# neighbor 198.51.100.1 route-map TO-ISP2 out",
                    "R1(config-router-af)# neighbor 198.51.100.1 send-community",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show stackwise-virtual dual-active-detection",
              note: { id: "Metode deteksi dan port yang dipakai.", en: "The detection method and the ports it uses." },
            },
            {
              cmd: "show mpls forwarding-table",
              note: {
                id: "Label lokal, label keluar, dan prefix. \"No Label\" di tengah jalur berarti LSP putus.",
                en: "Local label, outgoing label, and prefix. \"No Label\" mid-path means a broken LSP.",
              },
            },
            {
              cmd: "show bgp vpnv4 unicast all",
              note: { id: "Prefix per RD beserta next hop PE.", en: "Prefixes per RD with the PE next hop." },
            },
            {
              cmd: "show segment-routing mpls connected-prefix-sid-map ipv4",
              note: { id: "Prefix SID yang diiklankan router ini.", en: "Prefix SIDs this router advertises." },
            },
            {
              cmd: "show ip route tag 90",
              note: {
                id: "Rute dengan tag tertentu untuk memeriksa redistribution.",
                en: "Routes with a given tag, to check redistribution.",
              },
            },
            {
              cmd: "show ip bgp neighbors 198.51.100.1 advertised-routes",
              note: { id: "Rute yang benar-benar dikirim setelah kebijakan.", en: "Routes actually sent after policy." },
            },
          ],
          takeaways: [
            {
              id: "Port cost diubah di switch lokal; port priority diubah di switch hulu.",
              en: "Change port cost on the local switch; change port priority on the upstream switch.",
            },
            {
              id: "RD membuat prefix unik, RT mengatur impor dan ekspor.",
              en: "The RD makes prefixes unique, the RT controls import and export.",
            },
            {
              id: "Redistribusi ke EIGRP tanpa metric gagal diam-diam.",
              en: "Redistribution into EIGRP without a metric fails silently.",
            },
            {
              id: "Pada mutual redistribution di dua titik, selalu pakai route tag.",
              en: "Always use route tags for two-point mutual redistribution.",
            },
            {
              id: "ORIGINATOR_ID dan CLUSTER_LIST mencegah loop pada desain route reflector.",
              en: "ORIGINATOR_ID and CLUSTER_LIST prevent loops in route reflector designs.",
            },
          ],
          lab: {
            title: { id: "MPLS L3VPN di atas segment routing", en: "MPLS L3VPN over segment routing" },
            goal: {
              id: "Pelanggan CUST-A punya dua site. PE1 dan PE2 bertukar rute VPNv4 lewat iBGP, dan label transport berasal dari OSPF segment routing, tanpa LDP. Router P tidak mengenal rute pelanggan.",
              en: "Customer CUST-A has two sites. PE1 and PE2 exchange VPNv4 routes over iBGP, and transport labels come from OSPF segment routing, with no LDP. The P router knows no customer routes.",
            },
            topology: {
              height: 330,
              nodes: [
                {
                  name: "CE1",
                  type: "router",
                  x: 85,
                  y: 235,
                  notes: ["AS 65101", "LAN 172.20.1.0/24"],
                },
                {
                  name: "PE1",
                  type: "router",
                  x: 215,
                  y: 80,
                  notes: ["10.255.0.1", "SID 16001"],
                },
                {
                  name: "P",
                  type: "router",
                  x: 400,
                  y: 80,
                  notes: ["10.255.0.3", "SID 16003"],
                },
                {
                  name: "PE2",
                  type: "router",
                  x: 585,
                  y: 80,
                  notes: ["10.255.0.2", "SID 16002"],
                },
                {
                  name: "CE2",
                  type: "router",
                  x: 715,
                  y: 235,
                  notes: ["AS 65102", "LAN 172.20.2.0/24"],
                },
              ],
              links: [
                {
                  a: "CE1",
                  b: "PE1",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/1",
                  net: "192.168.1.0/30",
                },
                {
                  a: "PE1",
                  b: "P",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                },
                {
                  a: "P",
                  b: "PE2",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                },
                {
                  a: "PE2",
                  b: "CE2",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                  net: "192.168.2.0/30",
                },
              ],
              zones: [
                {
                  x: 130,
                  y: 8,
                  w: 540,
                  h: 140,
                  label: { id: "AS 65000: OSPF area 0, SR-MPLS", en: "AS 65000: OSPF area 0, SR-MPLS" },
                },
              ],
            },
            configs: [
              {
                device: "PE1",
                code: [
                  "hostname PE1",
                  "!",
                  "vrf definition CUST-A",
                  " rd 65000:11",
                  " address-family ipv4",
                  "  route-target export 65000:10",
                  "  route-target import 65000:10",
                  " exit-address-family",
                  "!",
                  "segment-routing mpls",
                  " connected-prefix-sid-map",
                  "  address-family ipv4",
                  "   10.255.0.1/32 index 1 range 1",
                  "  exit-address-family",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.0.1 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To P",
                  " ip address 10.0.13.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To customer CE",
                  " vrf forwarding CUST-A",
                  " ip address 192.168.1.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.1",
                  " segment-routing mpls",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  "!",
                  "router bgp 65000",
                  " bgp router-id 10.255.0.1",
                  " no bgp default ipv4-unicast",
                  " neighbor 10.255.0.2 remote-as 65000",
                  " neighbor 10.255.0.2 update-source Loopback0",
                  " address-family vpnv4",
                  "  neighbor 10.255.0.2 activate",
                  "  neighbor 10.255.0.2 send-community extended",
                  " exit-address-family",
                  " address-family ipv4 vrf CUST-A",
                  "  neighbor 192.168.1.2 remote-as 65101",
                  "  neighbor 192.168.1.2 activate",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "P",
                code: [
                  "hostname P",
                  "!",
                  "segment-routing mpls",
                  " connected-prefix-sid-map",
                  "  address-family ipv4",
                  "   10.255.0.3/32 index 3 range 1",
                  "  exit-address-family",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.0.3 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To PE1",
                  " ip address 10.0.13.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To PE2",
                  " ip address 10.0.23.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.3",
                  " segment-routing mpls",
                  " network 10.0.0.0 0.255.255.255 area 0",
                ].join('\n'),
              },
              {
                device: "PE2",
                code: [
                  "hostname PE2",
                  "!",
                  "vrf definition CUST-A",
                  " rd 65000:12",
                  " address-family ipv4",
                  "  route-target export 65000:10",
                  "  route-target import 65000:10",
                  " exit-address-family",
                  "!",
                  "segment-routing mpls",
                  " connected-prefix-sid-map",
                  "  address-family ipv4",
                  "   10.255.0.2/32 index 2 range 1",
                  "  exit-address-family",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.0.2 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To P",
                  " ip address 10.0.23.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To customer CE",
                  " vrf forwarding CUST-A",
                  " ip address 192.168.2.1 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.2",
                  " segment-routing mpls",
                  " network 10.0.0.0 0.255.255.255 area 0",
                  "!",
                  "router bgp 65000",
                  " bgp router-id 10.255.0.2",
                  " no bgp default ipv4-unicast",
                  " neighbor 10.255.0.1 remote-as 65000",
                  " neighbor 10.255.0.1 update-source Loopback0",
                  " address-family vpnv4",
                  "  neighbor 10.255.0.1 activate",
                  "  neighbor 10.255.0.1 send-community extended",
                  " exit-address-family",
                  " address-family ipv4 vrf CUST-A",
                  "  neighbor 192.168.2.2 remote-as 65102",
                  "  neighbor 192.168.2.2 activate",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "CE1",
                code: [
                  "hostname CE1",
                  "!",
                  "interface Loopback10",
                  " description Customer LAN",
                  " ip address 172.20.1.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To PE",
                  " ip address 192.168.1.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router bgp 65101",
                  " neighbor 192.168.1.1 remote-as 65000",
                  " address-family ipv4",
                  "  network 172.20.1.0 mask 255.255.255.0",
                  "  neighbor 192.168.1.1 activate",
                ].join('\n'),
              },
              {
                device: "CE2",
                code: [
                  "hostname CE2",
                  "!",
                  "interface Loopback10",
                  " description Customer LAN",
                  " ip address 172.20.2.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To PE",
                  " ip address 192.168.2.2 255.255.255.252",
                  " no shutdown",
                  "!",
                  "router bgp 65102",
                  " neighbor 192.168.2.1 remote-as 65000",
                  " address-family ipv4",
                  "  network 172.20.2.0 mask 255.255.255.0",
                  "  neighbor 192.168.2.1 activate",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show bgp vpnv4 unicast all` di PE1 menampilkan 172.20.2.0/24 dengan next hop 10.255.0.2.",
                en: "`show bgp vpnv4 unicast all` on PE1 shows 172.20.2.0/24 with next hop 10.255.0.2.",
              },
              {
                id: "`show mpls forwarding-table` di P menampilkan label 16001 dan 16002 dengan aksi Pop Label (PHP).",
                en: "`show mpls forwarding-table` on P shows labels 16001 and 16002 with the Pop Label action (PHP).",
              },
              {
                id: "Dari CE1, `traceroute 172.20.2.1 source Loopback10` menampilkan label 16002 dan label VPN.",
                en: "From CE1, `traceroute 172.20.2.1 source Loopback10` displays label 16002 and the VPN label.",
              },
              {
                id: "Hapus route-target import di PE2. Rute 172.20.1.0/24 harus hilang dari VRF.",
                en: "Remove the import route-target on PE2. The 172.20.1.0/24 route should disappear from the VRF.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "StackWise Virtual Link putus total dan kedua chassis menjadi aktif. Apa yang dilakukan chassis lama setelah dual-active terdeteksi?",
                en: "The StackWise Virtual Link fails completely and both chassis go active. What does the old active chassis do once dual-active is detected?",
              },
              options: [
                { id: "Masuk recovery mode dan mematikan port-nya", en: "Enters recovery mode and shuts its ports" },
                { id: "Mengganti IP SVI secara otomatis", en: "Changes its SVI IP addresses automatically" },
                { id: "Menghapus konfigurasi MEC", en: "Deletes the MEC configuration" },
                { id: "Menurunkan STP priority menjadi 0", en: "Lowers its STP priority to 0" },
              ],
              answer: 0,
              why: {
                id: "Recovery mode mencegah dua perangkat memakai IP dan MAC yang sama. Port SVL dan port yang dikecualikan tetap hidup.",
                en: "Recovery mode stops two devices from using the same IP and MAC. SVL ports and excluded ports stay up.",
              },
            },
            {
              q: {
                id: "Switch B punya dua link paralel ke root A dan memilih Gi0/1. Bagaimana memaksa B memakai Gi0/2 lewat port priority?",
                en: "Switch B has two parallel links to root A and picks Gi0/1. How do you force B to use Gi0/2 through port priority?",
              },
              options: [
                {
                  id: "Turunkan port priority di sisi B pada link kedua",
                  en: "Lower the port priority on B's side of the second link",
                },
                { id: "Naikkan bridge priority di switch B", en: "Raise the bridge priority on switch B" },
                {
                  id: "Turunkan port priority di sisi A pada link kedua",
                  en: "Lower the port priority on A's side of the second link",
                },
                {
                  id: "Naikkan port priority di sisi A pada link kedua",
                  en: "Raise the port priority on A's side of the second link",
                },
              ],
              answer: 2,
              why: {
                id: "B membandingkan port ID pengirim yang ada di BPDU dari A. Mengubah nilai di B hanya memengaruhi switch di hilirnya.",
                en: "B compares the sender port ID in the BPDUs from A. Changing it on B only affects switches further downstream.",
              },
            },
            {
              q: {
                id: "Apa fungsi label dalam (inner label) pada MPLS L3VPN?",
                en: "What does the inner label do in MPLS L3VPN?",
              },
              options: [
                { id: "Menunjuk VRF atau next hop di PE tujuan", en: "Identifies the VRF or next hop at the egress PE" },
                { id: "Menggantikan route distinguisher", en: "Replaces the route distinguisher" },
                { id: "Menentukan prioritas QoS", en: "Sets the QoS priority" },
                { id: "Menunjuk router P berikutnya", en: "Identifies the next P router" },
              ],
              answer: 0,
              why: {
                id: "VPN label dibagikan MP-BGP dan tidak diubah oleh router P. Label luar yang membawa paket ke PE.",
                en: "The VPN label is distributed by MP-BGP and is untouched by P routers. The outer label carries the packet to the PE.",
              },
            },
            {
              q: {
                id: "VRF di PE2 tidak menerima rute CUST-A walaupun terlihat di tabel VPNv4 PE1. Apa yang paling mungkin salah?",
                en: "The VRF on PE2 does not receive CUST-A routes, though PE1 shows them in VPNv4. What is most likely wrong?",
              },
              options: [
                { id: "Route-target import di PE2 tidak cocok", en: "PE2's import route-target does not match" },
                { id: "Hostname kedua PE berbeda", en: "The PE hostnames differ" },
                { id: "Route distinguisher di kedua PE berbeda", en: "The route distinguishers differ between PEs" },
                { id: "PHP aktif pada router P", en: "PHP is enabled on the P routers" },
              ],
              answer: 0,
              why: {
                id: "RT menentukan impor. RD boleh berbeda antar PE dan sering memang sengaja dibuat berbeda untuk load balancing.",
                en: "The RT controls import. RDs may differ between PEs and are often made different on purpose for load balancing.",
              },
            },
            {
              q: {
                id: "Loopback PE diringkas menjadi /24 oleh router P. Mengapa layanan L3VPN terputus?",
                en: "A P router summarizes PE loopbacks to a /24. Why does the L3VPN service break?",
              },
              options: [
                { id: "VRF berpindah ke tabel global", en: "The VRF moves into the global table" },
                { id: "MP-BGP menolak semua sesi iBGP", en: "MP-BGP rejects all iBGP sessions" },
                { id: "OSPF tidak mendukung prefix /24", en: "OSPF does not support /24 prefixes" },
                { id: "LSP berakhir di router yang meringkas", en: "The LSP ends at the summarizing router" },
              ],
              answer: 3,
              why: {
                id: "Router peringkas membuang label luar lalu melihat VPN label yang tidak dikenalnya. LSP harus utuh sampai /32 PE.",
                en: "The summarizing router pops the outer label and sees a VPN label it does not know. The LSP must run unbroken to the PE's /32.",
              },
            },
            {
              q: { id: "Apa itu penultimate hop popping (PHP)?", en: "What is penultimate hop popping (PHP)?" },
              options: [
                { id: "Router P mengganti RD pada paket", en: "P routers replace the RD in the packet" },
                { id: "PE pertama membuang label VPN", en: "The first PE removes the VPN label" },
                {
                  id: "Router sebelum terakhir membuang label luar",
                  en: "The second-to-last router removes the outer label",
                },
                { id: "Router terakhir menambahkan label baru", en: "The last router adds a new label" },
              ],
              answer: 2,
              why: {
                id: "PE tujuan mengiklankan implicit-null (label 3), sehingga PE hanya melakukan satu kali lookup untuk label VPN.",
                en: "The egress PE advertises implicit-null (label 3), so it performs only one lookup, for the VPN label.",
              },
            },
            {
              q: {
                id: "Bagaimana segment routing membagikan label pada jaringan SR-MPLS?",
                en: "How does segment routing distribute labels in an SR-MPLS network?",
              },
              options: [
                { id: "Lewat LDP", en: "Through LDP" },
                { id: "Lewat ekstensi IGP", en: "Through IGP extensions" },
                { id: "Lewat RSVP-TE", en: "Through RSVP-TE" },
                { id: "Lewat CDP", en: "Through CDP" },
              ],
              answer: 1,
              why: {
                id: "OSPF atau IS-IS membawa SID di dalam advertisement-nya, sehingga LDP dan state RSVP di setiap router tidak diperlukan.",
                en: "OSPF or IS-IS carries SIDs in its advertisements, so LDP and per-router RSVP state are not needed.",
              },
            },
            {
              q: {
                id: "SRGB default 16000-23999. Router mengiklankan prefix SID index 25. Label apa yang dipakai?",
                en: "The default SRGB is 16000-23999. A router advertises prefix SID index 25. Which label is used?",
              },
              options: [
                { id: "23974", en: "23974" },
                { id: "16025", en: "16025" },
                { id: "15025", en: "15025" },
                { id: "25", en: "25" },
              ],
              answer: 1,
              why: {
                id: "Label adalah awal SRGB ditambah index: 16000 + 25. Dengan SRGB yang sama di semua node, label konsisten di seluruh domain.",
                en: "The label is the SRGB base plus the index: 16000 + 25. With the same SRGB on every node, the label is consistent across the domain.",
              },
            },
            {
              q: {
                id: "Rute OSPF diredistribusikan ke EIGRP tetapi tidak muncul di tetangga EIGRP. Apa penyebab umumnya?",
                en: "OSPF routes are redistributed into EIGRP but never appear on EIGRP neighbors. What is the common cause?",
              },
              options: [
                { id: "AD EIGRP external terlalu rendah", en: "The EIGRP external AD is too low" },
                { id: "Seed metric tidak ditentukan", en: "No seed metric is set" },
                { id: "Kata kunci subnets tidak ada", en: "The subnets keyword is missing" },
                { id: "OSPF memakai area 0", en: "OSPF uses area 0" },
              ],
              answer: 1,
              why: {
                id: "Metric default ke EIGRP adalah tak terhingga, jadi rute tidak diiklankan. Isi metric di perintah redistribute atau dengan default-metric.",
                en: "The default metric into EIGRP is infinity, so the route is not advertised. Set it in the redistribute command or with default-metric.",
              },
            },
            {
              q: {
                id: "Apa metode paling andal untuk mencegah route feedback pada mutual redistribution di dua router?",
                en: "What is the most reliable way to prevent route feedback in mutual redistribution at two routers?",
              },
              options: [
                { id: "Route tag dengan deny pada arah balik", en: "Route tags with a deny in the reverse direction" },
                { id: "Mematikan split horizon", en: "Disabling split horizon" },
                { id: "Menaikkan hello timer di kedua domain", en: "Raising hello timers in both domains" },
                { id: "Memakai router ID yang sama", en: "Using the same router ID" },
              ],
              answer: 0,
              why: {
                id: "Tag ikut terbawa bersama rute, sehingga router kedua tahu asal rute dan menolaknya tanpa perlu daftar prefix.",
                en: "The tag travels with the route, so the second router knows its origin and rejects it without a prefix list.",
              },
            },
            {
              q: {
                id: "Apa perbedaan OSPF external type 1 dan type 2?",
                en: "How do OSPF external type 1 and type 2 differ?",
              },
              options: [
                { id: "E2 menambahkan cost internal ke ASBR", en: "E2 adds the internal cost to the ASBR" },
                { id: "E1 menambahkan cost internal ke ASBR", en: "E1 adds the internal cost to the ASBR" },
                { id: "E2 selalu dipilih daripada E1", en: "E2 is always preferred over E1" },
                { id: "E1 hanya berlaku di area stub", en: "E1 is valid only in stub areas" },
              ],
              answer: 1,
              why: {
                id: "Metric E2 tetap sama di semua router. E1 lebih tepat saat ada beberapa ASBR, dan E1 dipilih lebih dulu daripada E2.",
                en: "The E2 metric stays constant everywhere. E1 is better when there are several ASBRs, and E1 is preferred over E2.",
              },
            },
            {
              q: {
                id: "Atribut apa yang ditambahkan route reflector untuk mencegah loop antar cluster?",
                en: "Which attribute does a route reflector add to prevent loops between clusters?",
              },
              options: [
                { id: "ATOMIC_AGGREGATE", en: "ATOMIC_AGGREGATE" },
                { id: "LOCAL_PREF", en: "LOCAL_PREF" },
                { id: "CLUSTER_LIST", en: "CLUSTER_LIST" },
                { id: "AS_PATH", en: "AS_PATH" },
              ],
              answer: 2,
              why: {
                id: "RR menambahkan cluster ID-nya dan menolak rute yang sudah memuat ID itu. AS_PATH tidak berubah di dalam satu AS.",
                en: "The RR adds its cluster ID and rejects routes that already contain it. AS_PATH does not change inside one AS.",
              },
            },
            {
              q: {
                id: "Router A adalah route reflector client dan router B bukan client. Rute dari A dipantulkan RR ke mana?",
                en: "Router A is a route reflector client and router B is a non-client. Where does the RR reflect a route from A?",
              },
              options: [
                { id: "Hanya ke client lain", en: "Only to other clients" },
                { id: "Hanya ke tetangga eBGP", en: "Only to eBGP neighbors" },
                { id: "Tidak ke mana pun", en: "Nowhere" },
                { id: "Ke semua client lain dan non-client", en: "To all other clients and non-clients" },
              ],
              answer: 3,
              why: {
                id: "Rute dari client dipantulkan ke client dan non-client. Rute dari non-client hanya dipantulkan ke client.",
                en: "Routes from a client go to clients and non-clients. Routes from a non-client are reflected only to clients.",
              },
            },
            {
              q: {
                id: "Regular expression AS path mana yang hanya cocok dengan rute yang berasal dari AS lokal?",
                en: "Which AS path regular expression matches only routes originated in the local AS?",
              },
              options: [
                { id: "_65001_", en: "_65001_" },
                { id: ".*", en: ".*" },
                { id: "^[0-9]+$", en: "^[0-9]+$" },
                { id: "^$", en: "^$" },
              ],
              answer: 3,
              why: {
                id: "^$ berarti AS path kosong. Mengiklankan hanya rute ini mencegah AS Anda menjadi transit antar ISP.",
                en: "^$ means an empty AS path. Advertising only these routes keeps your AS from becoming transit between ISPs.",
              },
            },
            {
              q: {
                id: "Anda memasang community no-export pada rute ke ISP. Apa akibatnya?",
                en: "You attach the no-export community to a route sent to an ISP. What is the effect?",
              },
              options: [
                { id: "Local preference menjadi 0", en: "The local preference becomes 0" },
                { id: "ISP tidak memasangnya di routing table", en: "The ISP does not install it in its routing table" },
                { id: "Rute ditolak oleh ISP", en: "The ISP rejects the route" },
                { id: "ISP tidak meneruskannya ke AS lain", en: "The ISP does not pass it to other ASes" },
              ],
              answer: 3,
              why: {
                id: "no-export membatasi rute di dalam AS penerima. Agar terkirim, neighbor send-community harus aktif.",
                en: "no-export keeps the route within the receiving AS. For it to be sent, neighbor send-community must be enabled.",
              },
            },
            {
              q: {
                id: "AS path prepend ke ISP2 sudah dipasang, tetapi sebagian trafik masuk tetap lewat ISP2. Mengapa?",
                en: "AS path prepending toward ISP2 is in place, yet some inbound traffic still uses ISP2. Why?",
              },
              options: [
                { id: "Prepend hanya berlaku untuk IPv6", en: "Prepending works only for IPv6" },
                { id: "ISP2 mengabaikan prefix /24", en: "ISP2 ignores /24 prefixes" },
                { id: "Prepend mengubah weight di ISP2", en: "Prepending changes the weight at ISP2" },
                {
                  id: "ISP2 memilih rute pelanggan dengan local preference",
                  en: "ISP2 prefers customer routes by local preference",
                },
              ],
              answer: 3,
              why: {
                id: "Local preference diperiksa sebelum AS path. Banyak ISP menyediakan community agar pelanggan bisa menurunkan local preference di sisi mereka.",
                en: "Local preference is checked before AS path. Many ISPs offer communities that let customers lower local preference on their side.",
              },
            },
            {
              q: {
                id: "Masalah apa yang diselesaikan BGP Add-Path pada desain route reflector?",
                en: "Which problem does BGP Add-Path solve in route reflector designs?",
              },
              options: [
                { id: "RR hanya mengiklankan satu best path", en: "The RR advertises only one best path" },
                { id: "Sesi BGP tidak terenkripsi", en: "BGP sessions are unencrypted" },
                { id: "MED tidak dibandingkan antar AS", en: "MED is not compared between ASes" },
                { id: "RR kehabisan nomor AS", en: "The RR runs out of AS numbers" },
              ],
              answer: 0,
              why: {
                id: "Dengan Add-Path, client menerima beberapa jalur untuk satu prefix, sehingga ECMP dan konvergensi cepat (PIC) bisa berjalan.",
                en: "With Add-Path, clients receive several paths per prefix, which enables ECMP and fast convergence (PIC).",
              },
            },
            {
              q: {
                id: "Router iBGP menerima rute eBGP dari R1, tetapi next hop tidak terjangkau. Solusi yang paling umum adalah?",
                en: "An iBGP router receives an eBGP route from R1, but the next hop is unreachable. What is the most common fix?",
              },
              options: [
                { id: "maximum-paths ibgp di R1", en: "maximum-paths ibgp on R1" },
                { id: "neighbor next-hop-self di R1", en: "neighbor next-hop-self on R1" },
                { id: "no synchronization di R1", en: "no synchronization on R1" },
                { id: "neighbor ebgp-multihop di R1", en: "neighbor ebgp-multihop on R1" },
              ],
              answer: 1,
              why: {
                id: "iBGP mempertahankan next hop eBGP. next-hop-self menggantinya dengan alamat R1 yang dikenal IGP.",
                en: "iBGP preserves the eBGP next hop. next-hop-self replaces it with R1's address, which the IGP knows.",
              },
            },
            {
              q: {
                id: "Dua PE terhubung ke satu site pelanggan dengan OSPF sebagai PE-CE. Mekanisme apa yang mencegah loop LSA type 3?",
                en: "Two PEs connect to one customer site with OSPF as PE-CE. Which mechanism prevents type 3 LSA loops?",
              },
              options: [
                { id: "Forwarding address", en: "Forwarding address" },
                { id: "Poison reverse", en: "Poison reverse" },
                { id: "DN bit", en: "DN bit" },
                { id: "Split horizon", en: "Split horizon" },
              ],
              answer: 2,
              why: {
                id: "PE memasang DN bit pada LSA dari MP-BGP. PE lain yang menerima LSA itu di VRF tidak memakainya, sehingga rute tidak kembali ke backbone.",
                en: "The PE sets the DN bit on LSAs that came from MP-BGP. Another PE receiving that LSA in the VRF ignores it, so the route does not return to the backbone.",
              },
            },
            {
              q: {
                id: "Apa keunggulan TI-LFA dibanding LFA klasik?",
                en: "What advantage does TI-LFA have over classic LFA?",
              },
              options: [
                { id: "Tidak memerlukan IGP sama sekali", en: "It needs no IGP at all" },
                { id: "Bekerja tanpa CEF", en: "It works without CEF" },
                {
                  id: "Perlindungan untuk topologi apa pun yang masih terhubung",
                  en: "Protection for any topology that stays connected",
                },
                { id: "Hanya memakai satu label selamanya", en: "It always uses exactly one label" },
              ],
              answer: 2,
              why: {
                id: "LFA klasik bergantung pada tetangga yang bebas loop. TI-LFA memakai daftar segment untuk mengikuti jalur pasca-konvergensi.",
                en: "Classic LFA depends on a loop-free neighbor. TI-LFA uses a segment list to follow the post-convergence path.",
              },
            },
          ],
        },
        {
          id: "ccie-2",
          title: { id: "Cisco SD-Access", en: "Cisco SD-Access" },
          summary: {
            id: "Fabric campus yang memisahkan identitas dari lokasi: underlay, overlay, LISP, VXLAN, TrustSec, dan koneksi ke dunia luar.",
            en: "A campus fabric that separates identity from location: underlay, overlay, LISP, VXLAN, TrustSec, and connections to the outside.",
          },
          sections: [
            {
              title: { id: "Peran perangkat dalam fabric", en: "Device roles in the fabric" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Node fabric dan tugasnya", en: "Fabric nodes and their jobs" },
                  head: [
                    { id: "Node", en: "Node" },
                    { id: "Tugas", en: "Job" },
                    { id: "Teknologi", en: "Technology" },
                  ],
                  rows: [
                    [
                      { id: "Control plane node", en: "Control plane node" },
                      { id: "Menyimpan lokasi setiap endpoint", en: "Tracks the location of each endpoint" },
                      { id: "LISP map server / map resolver", en: "LISP map server / map resolver" },
                    ],
                    [
                      { id: "Edge node", en: "Edge node" },
                      { id: "Menghubungkan endpoint, anycast gateway", en: "Connects endpoints, anycast gateway" },
                      { id: "LISP xTR, VXLAN VTEP, 802.1X", en: "LISP xTR, VXLAN VTEP, 802.1X" },
                    ],
                    [
                      { id: "Border node", en: "Border node" },
                      { id: "Menghubungkan fabric ke jaringan lain", en: "Connects the fabric to other networks" },
                      { id: "LISP PxTR, BGP, VRF-Lite", en: "LISP PxTR, BGP, VRF-Lite" },
                    ],
                    [
                      { id: "Intermediate node", en: "Intermediate node" },
                      { id: "Meneruskan paket di underlay", en: "Forwards underlay packets" },
                      { id: "Routing IP saja", en: "IP routing only" },
                    ],
                    [
                      { id: "Extended node", en: "Extended node" },
                      { id: "Memperluas fabric di Layer 2", en: "Extends the fabric at Layer 2" },
                      { id: "802.1Q trunk ke edge", en: "802.1Q trunk to an edge" },
                    ],
                    [
                      { id: "Fabric WLC dan AP", en: "Fabric WLC and AP" },
                      {
                        id: "WLC mendaftarkan klien; AP membentuk VXLAN ke edge",
                        en: "WLC registers clients; APs build VXLAN to the edge",
                      },
                      { id: "CAPWAP control, VXLAN data", en: "CAPWAP control, VXLAN data" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**Catalyst Center** merancang dan mengotomasi fabric, sedangkan **ISE** mengautentikasi pengguna dan memberi SGT. Keduanya bertukar data lewat **pxGrid** dan REST API.",
                    en: "**Catalyst Center** designs and automates the fabric, while **ISE** authenticates users and assigns SGTs. The two exchange data over **pxGrid** and REST APIs.",
                  },
                },
              ],
            },
            {
              title: { id: "Underlay", en: "Underlay" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Underlay hanya bertugas membawa paket antar **RLOC** (Loopback0 setiap node). Rancang sebagai jaringan **routed access** point-to-point dengan IS-IS atau OSPF, MTU 9100, dan loopback /32 yang tidak diringkas di dalam site. **LAN Automation** bisa membangunnya otomatis memakai IS-IS dan PnP dari seed device. Dasar IS-IS dibahas di CCNP Chapter 8.",
                    en: "The underlay only carries packets between **RLOCs** (each node's Loopback0). Design it as a point-to-point **routed access** network with IS-IS or OSPF, an MTU of 9100, and /32 loopbacks that are not summarized inside the site. **LAN Automation** can build it automatically with IS-IS and PnP from a seed device. CCNP Chapter 8 covers IS-IS basics.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Underlay manual dengan IS-IS", en: "A manual underlay with IS-IS" },
                  code: [
                    "EDGE1(config)# system mtu 9100",
                    "EDGE1(config)# interface Loopback0",
                    "EDGE1(config-if)# ip address 10.255.1.11 255.255.255.255",
                    "EDGE1(config-if)# ip router isis",
                    "EDGE1(config)# interface TenGigabitEthernet1/1/1",
                    "EDGE1(config-if)# no switchport",
                    "EDGE1(config-if)# ip address 10.254.1.1 255.255.255.254",
                    "EDGE1(config-if)# ip router isis",
                    "EDGE1(config-if)# isis network point-to-point",
                    "EDGE1(config-if)# bfd interval 250 min_rx 250 multiplier 3",
                    "EDGE1(config)# router isis",
                    "EDGE1(config-router)# net 49.0001.0102.5500.1011.00",
                    "EDGE1(config-router)# is-type level-2-only",
                    "EDGE1(config-router)# metric-style wide",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Overlay: LISP, VXLAN, dan anycast gateway", en: "Overlay: LISP, VXLAN, and anycast gateway" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Alur paket antar dua edge: (1) endpoint tersambung dan diautentikasi, (2) edge mendaftarkan IP, MAC, dan VNI-nya ke control plane node dengan **map-register**, (3) edge pengirim menanyakan tujuan dengan **map-request**, (4) hasilnya disimpan di **map-cache**, (5) paket dibungkus **VXLAN** langsung ke RLOC tujuan beserta **SGT**.",
                    en: "Packet flow between two edges: (1) the endpoint connects and authenticates, (2) the edge registers its IP, MAC, and VNI with the control plane node using a **map-register**, (3) the sending edge asks for the destination with a **map-request**, (4) the answer goes into the **map-cache**, (5) the packet is wrapped in **VXLAN** straight to the destination RLOC with its **SGT**.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "**Anycast gateway** memasang IP dan MAC gateway yang sama di semua edge node, sehingga host dapat berpindah tanpa mengganti gateway. Pada **LISP Pub/Sub**, border berlangganan perubahan ke control plane node, sehingga BGP tidak lagi diperlukan di antara keduanya dan konvergensi lebih cepat dibanding model **LISP/BGP** lama.",
                    en: "The **anycast gateway** puts the same gateway IP and MAC on every edge node, so hosts can roam without changing gateways. With **LISP Pub/Sub**, borders subscribe to updates from the control plane node, so BGP is no longer needed between them and convergence is faster than in the older **LISP/BGP** model.",
                  },
                },
              ],
            },
            {
              title: { id: "Segmentasi makro dan mikro", en: "Macro and micro segmentation" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Dua tingkat segmentasi", en: "Two levels of segmentation" },
                  head: [
                    { id: "Tingkat", en: "Level" },
                    { id: "Mekanisme", en: "Mechanism" },
                    { id: "Contoh", en: "Example" },
                  ],
                  rows: [
                    [
                      { id: "Makro", en: "Macro" },
                      { id: "Virtual Network (VN) = VRF + VNI Layer 3", en: "Virtual Network (VN) = VRF + Layer 3 VNI" },
                      { id: "Karyawan terpisah dari IoT", en: "Employees separated from IoT" },
                    ],
                    [
                      { id: "Mikro", en: "Micro" },
                      { id: "SGT + SGACL di dalam VN", en: "SGTs + SGACLs within a VN" },
                      { id: "Kontraktor tidak boleh ke server HR", en: "Contractors blocked from HR servers" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Trafik antar VN **harus** keluar lewat border ke **fusion device** (firewall atau router) yang melakukan route leaking. SGACL diunduh dari ISE dan diterapkan di **edge node tujuan** (egress enforcement).",
                    en: "Traffic between VNs **must** leave through a border to a **fusion device** (a firewall or router) that leaks routes. SGACLs are downloaded from ISE and enforced on the **destination edge node** (egress enforcement).",
                  },
                },
              ],
            },
            {
              title: { id: "Border handoff", en: "Border handoff" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Jenis border", en: "Border types" },
                  head: [
                    { id: "Jenis", en: "Type" },
                    { id: "Menghubungkan ke", en: "Connects to" },
                    { id: "Perilaku LISP", en: "LISP behavior" },
                  ],
                  rows: [
                    [
                      { id: "Internal", en: "Internal" },
                      { id: "Jaringan perusahaan yang dikenal", en: "Known enterprise networks" },
                      { id: "Mendaftarkan prefix luar ke control plane", en: "Registers outside prefixes with the control plane" },
                    ],
                    [
                      { id: "External (default)", en: "External (default)" },
                      { id: "Jaringan tak dikenal, internet", en: "Unknown networks, internet" },
                      { id: "Default exit, tidak mendaftarkan prefix", en: "Default exit, registers no prefixes" },
                    ],
                    [
                      { id: "Internal + external", en: "Internal + external" },
                      { id: "Keduanya", en: "Both" },
                      { id: "Gabungan", en: "Combination" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**IP transit** memakai VRF-Lite dengan eBGP per VN ke fusion device; SGT hilang kecuali dibawa inline tagging atau SXP. **SD-Access transit** menghubungkan antar site dengan VXLAN sehingga VN dan SGT tetap terbawa.",
                    en: "**IP transit** uses VRF-Lite with per-VN eBGP to the fusion device; the SGT is lost unless inline tagging or SXP carries it. **SD-Access transit** connects sites with VXLAN, so VNs and SGTs are preserved.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Border: handoff VRF-Lite per VN", en: "Border: per-VN VRF-Lite handoff" },
                  code: [
                    "BORDER1(config)# vlan 3001",
                    "BORDER1(config)# interface TenGigabitEthernet1/0/1",
                    "BORDER1(config-if)# switchport mode trunk",
                    "BORDER1(config-if)# switchport trunk allowed vlan 3001",
                    "BORDER1(config)# interface Vlan3001",
                    "BORDER1(config-if)# vrf forwarding CAMPUS_VN",
                    "BORDER1(config-if)# ip address 172.16.31.1 255.255.255.252",
                    "BORDER1(config)# router bgp 65100",
                    "BORDER1(config-router)# address-family ipv4 vrf CAMPUS_VN",
                    "BORDER1(config-router-af)# neighbor 172.16.31.2 remote-as 65200",
                    "BORDER1(config-router-af)# neighbor 172.16.31.2 activate",
                    "BORDER1(config-router-af)# aggregate-address 10.20.0.0 255.255.0.0 summary-only",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show lisp session",
              note: {
                id: "Sesi TCP 4342 ke control plane node harus Up.",
                en: "The TCP 4342 session to the control plane node must be Up.",
              },
            },
            {
              cmd: "show lisp site",
              note: {
                id: "Di control plane node: EID terdaftar dan RLOC-nya.",
                en: "On the control plane node: registered EIDs and their RLOCs.",
              },
            },
            {
              cmd: "show lisp instance-id 4099 ipv4 map-cache",
              note: { id: "Tujuan yang sudah dipelajari edge node.", en: "Destinations the edge node has learned." },
            },
            {
              cmd: "show device-tracking database",
              note: {
                id: "Pasangan IP dan MAC lokal; tanpa entri di sini endpoint tidak didaftarkan.",
                en: "Local IP and MAC pairs; without an entry, the endpoint is not registered.",
              },
            },
            {
              cmd: "show authentication sessions interface Gi1/0/5 details",
              note: { id: "Metode, status, VLAN, dan SGT dari ISE.", en: "Method, status, VLAN, and SGT from ISE." },
            },
            {
              cmd: "show cts role-based counters",
              note: { id: "Paket yang diizinkan dan ditolak SGACL.", en: "Packets permitted and denied by SGACLs." },
            },
          ],
          takeaways: [
            {
              id: "LISP = control plane, VXLAN = data plane, TrustSec = policy plane.",
              en: "LISP = control plane, VXLAN = data plane, TrustSec = policy plane.",
            },
            {
              id: "VN untuk isolasi penuh, SGT untuk aturan di dalam VN.",
              en: "VNs give full isolation, SGTs give rules within a VN.",
            },
            {
              id: "Trafik antar VN melewati border dan fusion device.",
              en: "Inter-VN traffic crosses the border and a fusion device.",
            },
            {
              id: "Loopback RLOC harus terjangkau sebagai /32 dan MTU underlay harus cukup besar.",
              en: "RLOC loopbacks must be reachable as /32s and the underlay MTU must be large enough.",
            },
            {
              id: "Jika endpoint tidak terdaftar, periksa berurutan: autentikasi, device tracking, sesi LISP.",
              en: "If an endpoint is not registered, check in order: authentication, device tracking, LISP session.",
            },
          ],
          lab: {
            title: {
              id: "Underlay SD-Access dan handoff ke fusion router",
              en: "SD-Access underlay and handoff to a fusion router",
            },
            goal: {
              id: "Lab ini mencakup bagian yang dikonfigurasi dengan tangan: underlay IS-IS, handoff VRF-Lite di BORDER, dan FUSION. Overlay (LISP, VXLAN, anycast gateway, SGT) dipasang Catalyst Center setelah underlay siap.",
              en: "This lab covers the parts configured by hand: the IS-IS underlay, the VRF-Lite handoff on BORDER, and FUSION. Catalyst Center deploys the overlay (LISP, VXLAN, anycast gateway, SGTs) once the underlay is ready.",
            },
            topology: {
              height: 410,
              nodes: [
                {
                  name: "SHARED",
                  type: "server",
                  x: 110,
                  y: 60,
                  notes: ["10.10.1.0/24", "DHCP, DNS, ISE"],
                },
                {
                  name: "FUSION",
                  type: "router",
                  x: 400,
                  y: 60,
                  notes: ["AS 65200"],
                },
                {
                  name: "BORDER",
                  type: "switch",
                  x: 400,
                  y: 190,
                  notes: ["Lo0: 10.255.1.1", "Control plane"],
                },
                {
                  name: "EDGE1",
                  type: "switch",
                  x: 190,
                  y: 345,
                  notes: ["Lo0: 10.255.1.11"],
                },
                {
                  name: "EDGE2",
                  type: "switch",
                  x: 610,
                  y: 345,
                  notes: ["Lo0: 10.255.1.12"],
                },
              ],
              links: [
                {
                  a: "SHARED",
                  b: "FUSION",
                  bPort: "Gi0/0/1",
                },
                {
                  a: "FUSION",
                  b: "BORDER",
                  aPort: "Gi0/0/0",
                  bPort: "Te1/0/1",
                },
                {
                  a: "BORDER",
                  b: "EDGE1",
                  aPort: "Te1/0/11",
                  bPort: "Te1/1/1",
                  net: "10.254.1.0/31",
                },
                {
                  a: "BORDER",
                  b: "EDGE2",
                  aPort: "Te1/0/12",
                  bPort: "Te1/1/1",
                  net: "10.254.1.2/31",
                },
              ],
              zones: [
                {
                  x: 60,
                  y: 130,
                  w: 680,
                  h: 270,
                  label: { id: "Fabric, AS 65100", en: "Fabric, AS 65100" },
                },
              ],
            },
            configs: [
              {
                device: "BORDER",
                code: [
                  "hostname BORDER",
                  "system mtu 9100",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.1.1 255.255.255.255",
                  " ip router isis",
                  "!",
                  "interface TenGigabitEthernet1/0/11",
                  " description To EDGE1",
                  " no switchport",
                  " ip address 10.254.1.0 255.255.255.254",
                  " ip router isis",
                  " isis network point-to-point",
                  " bfd interval 250 min_rx 250 multiplier 3",
                  "!",
                  "interface TenGigabitEthernet1/0/12",
                  " description To EDGE2",
                  " no switchport",
                  " ip address 10.254.1.2 255.255.255.254",
                  " ip router isis",
                  " isis network point-to-point",
                  " bfd interval 250 min_rx 250 multiplier 3",
                  "!",
                  "router isis",
                  " net 49.0001.0102.5500.1001.00",
                  " is-type level-2-only",
                  " metric-style wide",
                  " bfd all-interfaces",
                  "!",
                  "! VRFs are created by Catalyst Center; shown here for a manual lab",
                  "vrf definition CAMPUS_VN",
                  " rd 1:4099",
                  " address-family ipv4",
                  " exit-address-family",
                  "vrf definition IOT_VN",
                  " rd 1:4100",
                  " address-family ipv4",
                  " exit-address-family",
                  "!",
                  "vlan 3001-3002",
                  "!",
                  "interface TenGigabitEthernet1/0/1",
                  " description Handoff to FUSION",
                  " switchport mode trunk",
                  " switchport trunk allowed vlan 3001,3002",
                  "!",
                  "interface Vlan3001",
                  " vrf forwarding CAMPUS_VN",
                  " ip address 172.16.31.1 255.255.255.252",
                  "interface Vlan3002",
                  " vrf forwarding IOT_VN",
                  " ip address 172.16.32.1 255.255.255.252",
                  "!",
                  "! Endpoint pools; in a real fabric LISP provides these routes",
                  "ip route vrf CAMPUS_VN 10.20.0.0 255.255.0.0 Null0",
                  "ip route vrf IOT_VN 10.30.0.0 255.255.0.0 Null0",
                  "!",
                  "router bgp 65100",
                  " bgp router-id 10.255.1.1",
                  " address-family ipv4 vrf CAMPUS_VN",
                  "  network 10.20.0.0 mask 255.255.0.0",
                  "  neighbor 172.16.31.2 remote-as 65200",
                  "  neighbor 172.16.31.2 activate",
                  " exit-address-family",
                  " address-family ipv4 vrf IOT_VN",
                  "  network 10.30.0.0 mask 255.255.0.0",
                  "  neighbor 172.16.32.2 remote-as 65200",
                  "  neighbor 172.16.32.2 activate",
                  " exit-address-family",
                ].join('\n'),
              },
              {
                device: "FUSION",
                code: [
                  "hostname FUSION",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " no ip address",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/0.3001",
                  " description CAMPUS_VN",
                  " encapsulation dot1Q 3001",
                  " ip address 172.16.31.2 255.255.255.252",
                  "!",
                  "interface GigabitEthernet0/0/0.3002",
                  " description IOT_VN",
                  " encapsulation dot1Q 3002",
                  " ip address 172.16.32.2 255.255.255.252",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description Shared services",
                  " ip address 10.10.1.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "! Each VN learns the shared services only, never the other VN",
                  "ip prefix-list SHARED seq 5 permit 10.10.1.0/24",
                  "!",
                  "router bgp 65200",
                  " bgp router-id 10.10.1.1",
                  " neighbor 172.16.31.1 remote-as 65100",
                  " neighbor 172.16.32.1 remote-as 65100",
                  " address-family ipv4",
                  "  network 10.10.1.0 mask 255.255.255.0",
                  "  neighbor 172.16.31.1 activate",
                  "  neighbor 172.16.31.1 prefix-list SHARED out",
                  "  neighbor 172.16.32.1 activate",
                  "  neighbor 172.16.32.1 prefix-list SHARED out",
                ].join('\n'),
              },
              {
                device: "EDGE1",
                code: [
                  "hostname EDGE1",
                  "system mtu 9100",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.1.11 255.255.255.255",
                  " ip router isis",
                  "!",
                  "interface TenGigabitEthernet1/1/1",
                  " description To BORDER",
                  " no switchport",
                  " ip address 10.254.1.1 255.255.255.254",
                  " ip router isis",
                  " isis network point-to-point",
                  " bfd interval 250 min_rx 250 multiplier 3",
                  "!",
                  "router isis",
                  " net 49.0001.0102.5500.1011.00",
                  " is-type level-2-only",
                  " metric-style wide",
                  " bfd all-interfaces",
                ].join('\n'),
              },
              {
                device: "EDGE2",
                code: [
                  "hostname EDGE2",
                  "system mtu 9100",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.1.12 255.255.255.255",
                  " ip router isis",
                  "!",
                  "interface TenGigabitEthernet1/1/1",
                  " description To BORDER",
                  " no switchport",
                  " ip address 10.254.1.3 255.255.255.254",
                  " ip router isis",
                  " isis network point-to-point",
                  " bfd interval 250 min_rx 250 multiplier 3",
                  "!",
                  "router isis",
                  " net 49.0001.0102.5500.1012.00",
                  " is-type level-2-only",
                  " metric-style wide",
                  " bfd all-interfaces",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "Dari EDGE1, `ping 10.255.1.12 source Loopback0 size 9000 df-bit` harus berhasil. Ini membuktikan jangkauan RLOC dan MTU.",
                en: "From EDGE1, `ping 10.255.1.12 source Loopback0 size 9000 df-bit` should succeed. This proves RLOC reachability and MTU.",
              },
              {
                id: "`show bgp vpnv4 unicast vrf CAMPUS_VN` di BORDER menampilkan 10.10.1.0/24, tetapi tidak menampilkan 10.30.0.0/16.",
                en: "`show bgp vpnv4 unicast vrf CAMPUS_VN` on BORDER shows 10.10.1.0/24 but not 10.30.0.0/16.",
              },
              {
                id: "Setelah fabric dipasang Catalyst Center, jalankan `show lisp session` di EDGE1. Hapus dulu static route Null0 agar tidak bentrok dengan rute dari LISP.",
                en: "After Catalyst Center deploys the fabric, run `show lisp session` on EDGE1. Remove the Null0 static routes first so they do not clash with the routes from LISP.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Teknologi mana yang berperan sebagai control plane di SD-Access?",
                en: "Which technology is the control plane in SD-Access?",
              },
              options: [
                { id: "IS-IS", en: "IS-IS" },
                { id: "LISP", en: "LISP" },
                { id: "TrustSec", en: "TrustSec" },
                { id: "VXLAN", en: "VXLAN" },
              ],
              answer: 1,
              why: {
                id: "LISP memetakan endpoint ke lokasi. VXLAN adalah data plane, TrustSec adalah policy plane, dan IS-IS berada di underlay.",
                en: "LISP maps endpoints to locations. VXLAN is the data plane, TrustSec the policy plane, and IS-IS sits in the underlay.",
              },
            },
            {
              q: {
                id: "Perangkat apa yang menjadi gateway bagi endpoint kabel di fabric?",
                en: "Which device acts as the gateway for wired endpoints in the fabric?",
              },
              options: [
                { id: "Intermediate node", en: "Intermediate node" },
                { id: "Border node", en: "Border node" },
                { id: "Control plane node", en: "Control plane node" },
                { id: "Edge node", en: "Edge node" },
              ],
              answer: 3,
              why: {
                id: "Anycast gateway ada di setiap edge node, jadi host selalu memakai gateway di switch tempat ia terhubung.",
                en: "The anycast gateway exists on every edge node, so a host always uses the gateway on the switch it connects to.",
              },
            },
            {
              q: {
                id: "Pesan LISP apa yang dikirim edge node setelah endpoint baru tersambung?",
                en: "Which LISP message does an edge node send after a new endpoint connects?",
              },
              options: [
                { id: "Map-request ke border node", en: "Map-request to the border node" },
                { id: "Map-notify ke Catalyst Center", en: "Map-notify to Catalyst Center" },
                { id: "Map-reply ke ISE", en: "Map-reply to ISE" },
                { id: "Map-register ke control plane node", en: "Map-register to the control plane node" },
              ],
              answer: 3,
              why: {
                id: "Edge node berperan sebagai ETR dan mendaftarkan EID beserta RLOC-nya. Map-request dipakai untuk mencari tujuan.",
                en: "The edge node acts as an ETR and registers the EID with its RLOC. A map-request is used to find a destination.",
              },
            },
            {
              q: {
                id: "Apa yang membawa SGT di dalam fabric SD-Access?",
                en: "What carries the SGT inside an SD-Access fabric?",
              },
              options: [
                { id: "Header VXLAN-GPO", en: "The VXLAN-GPO header" },
                { id: "Label MPLS", en: "An MPLS label" },
                { id: "Atribut community BGP", en: "A BGP community attribute" },
                { id: "Field DSCP di header IP", en: "The DSCP field in the IP header" },
              ],
              answer: 0,
              why: {
                id: "Group Policy Option menambahkan field 16-bit untuk SGT di header VXLAN, sehingga kebijakan ikut bersama paket.",
                en: "The Group Policy Option adds a 16-bit SGT field to the VXLAN header, so policy travels with the packet.",
              },
            },
            {
              q: {
                id: "Karyawan dan IoT harus terisolasi total. Pendekatan mana yang tepat?",
                en: "Employees and IoT must be completely isolated. Which approach fits?",
              },
              options: [
                { id: "Dua Virtual Network terpisah", en: "Two separate Virtual Networks" },
                { id: "Satu VLAN dengan port security", en: "One VLAN with port security" },
                { id: "Satu VN dengan dua subnet", en: "One VN with two subnets" },
                { id: "Dua SSID di VN yang sama", en: "Two SSIDs in the same VN" },
              ],
              answer: 0,
              why: {
                id: "Setiap VN adalah VRF sendiri, sehingga tidak ada jalur antar keduanya di dalam fabric. Ini disebut macro segmentation.",
                en: "Each VN is its own VRF, so there is no path between them inside the fabric. This is macro segmentation.",
              },
            },
            {
              q: {
                id: "Dua endpoint berada di VN dan subnet yang sama, tetapi tidak boleh saling berkomunikasi. Apa yang dipakai?",
                en: "Two endpoints share a VN and subnet but must not communicate. What do you use?",
              },
              options: [
                { id: "Fusion router di antara keduanya", en: "A fusion router between them" },
                { id: "Border node terpisah", en: "Separate border nodes" },
                { id: "SGT dengan SGACL deny", en: "SGTs with a deny SGACL" },
                { id: "Static route ke Null0", en: "A static route to Null0" },
              ],
              answer: 2,
              why: {
                id: "Micro segmentation berlaku bahkan di dalam satu subnet karena kebijakan melihat grup, bukan alamat IP.",
                en: "Micro segmentation applies even within one subnet, because policy looks at groups rather than IP addresses.",
              },
            },
            {
              q: {
                id: "Di mana SGACL umumnya diterapkan dalam fabric?",
                en: "Where are SGACLs typically enforced in the fabric?",
              },
              options: [
                { id: "Control plane node", en: "The control plane node" },
                { id: "Edge node tempat sumber berada", en: "The edge node where the source sits" },
                { id: "Server ISE", en: "The ISE server" },
                { id: "Edge node tempat tujuan berada", en: "The edge node where the destination sits" },
              ],
              answer: 3,
              why: {
                id: "Egress enforcement membuat setiap edge hanya perlu mengunduh kebijakan untuk SGT yang terhubung padanya.",
                en: "With egress enforcement, each edge downloads policy only for the SGTs connected to it.",
              },
            },
            {
              q: { id: "Apa fungsi fusion device?", en: "What is the role of a fusion device?" },
              options: [
                { id: "Mengautentikasi pengguna 802.1X", en: "Authenticates 802.1X users" },
                {
                  id: "Membocorkan rute antar VN atau ke shared services",
                  en: "Leaks routes between VNs or to shared services",
                },
                { id: "Menyimpan database EID ke RLOC", en: "Stores the EID-to-RLOC database" },
                { id: "Menjalankan LAN Automation", en: "Runs LAN Automation" },
              ],
              answer: 1,
              why: {
                id: "VN terisolasi secara desain. Layanan bersama seperti DHCP dan DNS dijangkau melalui fusion router atau firewall di luar fabric.",
                en: "VNs are isolated by design. Shared services such as DHCP and DNS are reached through a fusion router or firewall outside the fabric.",
              },
            },
            {
              q: {
                id: "Border mana yang tepat untuk jalur keluar ke internet?",
                en: "Which border type suits the exit toward the internet?",
              },
              options: [
                { id: "Extended node", en: "Extended node" },
                { id: "External (default) border", en: "External (default) border" },
                {
                  id: "Control plane border yang tidak meneruskan trafik",
                  en: "A control plane border that forwards no traffic",
                },
                { id: "Internal border", en: "Internal border" },
              ],
              answer: 1,
              why: {
                id: "External border menjadi tujuan default untuk EID yang tidak dikenal. Internal border mendaftarkan prefix spesifik yang diketahui.",
                en: "An external border is the default destination for unknown EIDs. An internal border registers specific known prefixes.",
              },
            },
            {
              q: {
                id: "Dua site SD-Access harus mempertahankan VN dan SGT di antara keduanya. Transit mana yang dipilih?",
                en: "Two SD-Access sites must preserve VNs and SGTs between them. Which transit do you choose?",
              },
              options: [
                { id: "Layer 2 handoff", en: "Layer 2 handoff" },
                { id: "SD-Access transit", en: "SD-Access transit" },
                { id: "Internet transit dengan NAT", en: "Internet transit with NAT" },
                { id: "IP transit tanpa SXP", en: "IP transit without SXP" },
              ],
              answer: 1,
              why: {
                id: "SD-Access transit memakai VXLAN antar border sehingga VNI dan SGT utuh. Pada IP transit, SGT harus dibawa cara lain.",
                en: "SD-Access transit uses VXLAN between borders, so the VNI and SGT stay intact. With IP transit, the SGT must travel another way.",
              },
            },
            {
              q: {
                id: "Berapa overhead VXLAN yang membuat MTU underlay perlu dinaikkan?",
                en: "How much VXLAN overhead makes a larger underlay MTU necessary?",
              },
              options: [
                { id: "Sekitar 4 byte", en: "About 4 bytes" },
                { id: "Sekitar 500 byte", en: "About 500 bytes" },
                { id: "Sekitar 24 byte", en: "About 24 bytes" },
                { id: "Sekitar 50 byte", en: "About 50 bytes" },
              ],
              answer: 3,
              why: {
                id: "Ethernet luar 14, IP 20, UDP 8, dan VXLAN 8 byte berjumlah 50. MTU 9100 memberi ruang yang aman.",
                en: "Outer Ethernet 14, IP 20, UDP 8, and VXLAN 8 bytes add up to 50. An MTU of 9100 leaves safe headroom.",
              },
            },
            {
              q: {
                id: "Protokol IGP apa yang dikonfigurasi LAN Automation untuk underlay?",
                en: "Which IGP does LAN Automation configure for the underlay?",
              },
              options: [
                { id: "OSPF", en: "OSPF" },
                { id: "IS-IS", en: "IS-IS" },
                { id: "EIGRP", en: "EIGRP" },
                { id: "RIPv2", en: "RIPv2" },
              ],
              answer: 1,
              why: {
                id: "LAN Automation memakai PnP dan IS-IS. Underlay manual boleh memakai IGP lain selama loopback terjangkau.",
                en: "LAN Automation uses PnP and IS-IS. A manual underlay may use another IGP as long as loopbacks are reachable.",
              },
            },
            {
              q: {
                id: "Endpoint lolos 802.1X, tetapi tidak muncul di show lisp site. Tabel apa yang diperiksa berikutnya di edge?",
                en: "An endpoint passes 802.1X but is missing from show lisp site. Which table do you check next on the edge?",
              },
              options: [
                { id: "show ip nat translations", en: "show ip nat translations" },
                { id: "show ip bgp summary", en: "show ip bgp summary" },
                { id: "show device-tracking database", en: "show device-tracking database" },
                { id: "show spanning-tree root", en: "show spanning-tree root" },
              ],
              answer: 2,
              why: {
                id: "LISP mendaftarkan endpoint dari data device tracking (IP dan MAC). Tanpa IP dari DHCP atau trafik ARP, entri tidak terbentuk.",
                en: "LISP registers endpoints from device-tracking data (IP and MAC). Without a DHCP address or ARP traffic, no entry forms.",
              },
            },
            {
              q: {
                id: "Bagaimana trafik data klien wireless mengalir pada fabric-enabled wireless?",
                en: "How does client data flow in fabric-enabled wireless?",
              },
              options: [
                { id: "Dari AP ke edge node lewat VXLAN", en: "From the AP to the edge node over VXLAN" },
                { id: "Dari AP ke WLC lewat CAPWAP", en: "From the AP to the WLC over CAPWAP" },
                { id: "Dari AP ke border lewat GRE", en: "From the AP to the border over GRE" },
                { id: "Dari AP ke ISE lewat RADIUS", en: "From the AP to ISE over RADIUS" },
              ],
              answer: 0,
              why: {
                id: "Hanya control yang lewat CAPWAP ke WLC. Data didistribusikan di edge, sehingga klien kabel dan nirkabel mendapat kebijakan yang sama.",
                en: "Only control traffic uses CAPWAP to the WLC. Data is distributed at the edge, so wired and wireless clients get the same policy.",
              },
            },
            {
              q: {
                id: "Apa keuntungan LISP Pub/Sub dibanding LISP/BGP?",
                en: "What is an advantage of LISP Pub/Sub over LISP/BGP?",
              },
              options: [
                { id: "Edge node tidak lagi memerlukan underlay", en: "Edge nodes no longer need an underlay" },
                { id: "Fabric dapat berjalan tanpa border", en: "The fabric can run without a border" },
                {
                  id: "Border menerima perubahan tanpa BGP ke control plane",
                  en: "Borders get updates without BGP to the control plane",
                },
                { id: "SGT tidak lagi diperlukan", en: "SGTs are no longer needed" },
              ],
              answer: 2,
              why: {
                id: "Border berlangganan langsung ke tabel LISP. Desainnya lebih sederhana dan konvergensi lebih cepat, termasuk untuk default route dinamis.",
                en: "Borders subscribe directly to the LISP table. The design is simpler and converges faster, including for dynamic default routes.",
              },
            },
            {
              q: {
                id: "DHCP server melihat relay dengan IP anycast gateway yang sama dari semua edge. Bagaimana balasan kembali ke edge yang benar?",
                en: "A DHCP server sees relays from every edge with the same anycast gateway IP. How does the reply reach the right edge?",
              },
              options: [
                { id: "Server mengirim broadcast ke seluruh fabric", en: "The server broadcasts to the whole fabric" },
                { id: "Setiap edge memiliki DHCP server lokal", en: "Each edge runs a local DHCP server" },
                { id: "Option 82 memuat RLOC edge asal", en: "Option 82 holds the originating edge's RLOC" },
                { id: "ISE meneruskan balasan lewat RADIUS", en: "ISE forwards the reply over RADIUS" },
              ],
              answer: 2,
              why: {
                id: "Edge menyisipkan RLOC dan VNI di option 82. Border membacanya saat balasan datang lalu mengirim paket ke edge yang tepat.",
                en: "The edge inserts its RLOC and VNI into option 82. The border reads it when the reply arrives and sends the packet to the right edge.",
              },
            },
            {
              q: {
                id: "Apa peran intermediate node di fabric?",
                en: "What is the role of an intermediate node in the fabric?",
              },
              options: [
                { id: "Hanya merutekan paket underlay", en: "Only routes underlay packets" },
                { id: "Membungkus paket VXLAN", en: "Encapsulates VXLAN packets" },
                { id: "Menerapkan SGACL", en: "Enforces SGACLs" },
                { id: "Mendaftarkan EID", en: "Registers EIDs" },
              ],
              answer: 0,
              why: {
                id: "Intermediate node hanya melihat header IP luar. Ia tidak perlu mengenal VN, SGT, atau endpoint.",
                en: "An intermediate node sees only the outer IP header. It needs no knowledge of VNs, SGTs, or endpoints.",
              },
            },
            {
              q: {
                id: "Integrasi Catalyst Center dan ISE memakai apa untuk berbagi konteks?",
                en: "What do Catalyst Center and ISE use to share context?",
              },
              options: [
                { id: "NetFlow", en: "NetFlow" },
                { id: "OMP", en: "OMP" },
                { id: "SXP saja", en: "SXP alone" },
                { id: "pxGrid", en: "pxGrid" },
              ],
              answer: 3,
              why: {
                id: "pxGrid membagikan sesi, SGT, dan kebijakan. SXP hanya membawa pemetaan IP ke SGT antar perangkat jaringan.",
                en: "pxGrid shares sessions, SGTs, and policy. SXP only carries IP-to-SGT mappings between network devices.",
              },
            },
            {
              q: {
                id: "Host berpindah dari Edge1 ke Edge2 dengan IP yang sama. Apa yang berubah?",
                en: "A host moves from Edge1 to Edge2 with the same IP. What changes?",
              },
              options: [
                { id: "RLOC untuk EID itu", en: "The RLOC for that EID" },
                { id: "EID host", en: "The host's EID" },
                { id: "VNI milik VN", en: "The VN's VNI" },
                { id: "Default gateway host", en: "The host's default gateway" },
              ],
              answer: 0,
              why: {
                id: "Edge2 mendaftarkan EID yang sama dengan RLOC baru. Control plane memberi tahu Edge1 agar trafik dialihkan.",
                en: "Edge2 registers the same EID with a new RLOC. The control plane notifies Edge1 so traffic is redirected.",
              },
            },
            {
              q: {
                id: "Handoff IP transit ke fusion router untuk 4 VN membutuhkan apa?",
                en: "What does an IP transit handoff to a fusion router need for 4 VNs?",
              },
              options: [
                { id: "Satu sesi eBGP global untuk semua VN", en: "One global eBGP session for all VNs" },
                { id: "Satu tunnel GRE per endpoint", en: "One GRE tunnel per endpoint" },
                { id: "Satu VLAN/SVI dan sesi eBGP per VN", en: "One VLAN/SVI and eBGP session per VN" },
                { id: "Satu sesi OMP per VN", en: "One OMP session per VN" },
              ],
              answer: 2,
              why: {
                id: "VRF-Lite menjaga pemisahan dengan membawa setiap VRF di VLAN dan sesi BGP tersendiri.",
                en: "VRF-Lite preserves the separation by carrying each VRF on its own VLAN and BGP session.",
              },
            },
          ],
        },
        {
          id: "ccie-3",
          title: { id: "Cisco SD-WAN", en: "Cisco SD-WAN" },
          summary: {
            id: "Komponen kontrol, OMP dan TLOC, template, serta kebijakan terpusat, lokal, dan berbasis aplikasi.",
            en: "Control components, OMP and TLOCs, templates, and centralized, localized, and application-aware policies.",
          },
          sections: [
            {
              title: { id: "Komponen dan onboarding", en: "Components and onboarding" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Empat komponen SD-WAN", en: "The four SD-WAN components" },
                  head: [
                    { id: "Komponen", en: "Component" },
                    { id: "Nama baru", en: "New name" },
                    { id: "Plane", en: "Plane" },
                    { id: "Fungsi", en: "Function" },
                  ],
                  rows: [
                    [
                      { id: "vManage", en: "vManage" },
                      { id: "SD-WAN Manager", en: "SD-WAN Manager" },
                      { id: "Management", en: "Management" },
                      { id: "GUI, API, template, monitoring", en: "GUI, API, template, monitoring" },
                    ],
                    [
                      { id: "vSmart", en: "vSmart" },
                      { id: "SD-WAN Controller", en: "SD-WAN Controller" },
                      { id: "Control", en: "Control" },
                      { id: "OMP, kebijakan, distribusi kunci", en: "OMP, policy, key distribution" },
                    ],
                    [
                      { id: "vBond", en: "vBond" },
                      { id: "SD-WAN Validator", en: "SD-WAN Validator" },
                      { id: "Orchestration", en: "Orchestration" },
                      { id: "Autentikasi awal dan NAT traversal", en: "First authentication and NAT traversal" },
                    ],
                    [
                      { id: "cEdge / vEdge", en: "cEdge / vEdge" },
                      { id: "WAN Edge", en: "WAN Edge" },
                      { id: "Data", en: "Data" },
                      { id: "Tunnel IPsec, BFD, routing lokal", en: "IPsec tunnels, BFD, local routing" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Urutan onboarding WAN Edge: (1) mendapat IP dan menemukan vBond, lewat PnP, ZTP, atau bootstrap; (2) saling mengautentikasi dengan sertifikat dan daftar serial; (3) vBond memberi alamat vManage dan vSmart; (4) terhubung ke vManage dan menerima konfigurasi; (5) membuka OMP ke vSmart; (6) membangun tunnel IPsec dan BFD ke lokasi lain.",
                    en: "WAN Edge onboarding order: (1) get an IP and find vBond, through PnP, ZTP, or bootstrap; (2) authenticate each other with certificates and the serial list; (3) vBond provides the vManage and vSmart addresses; (4) connect to vManage and receive configuration; (5) open OMP to vSmart; (6) build IPsec tunnels and BFD to other sites.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "Koneksi kontrol memakai **DTLS** (UDP 12346, default) atau **TLS**. Empat nilai yang harus benar: **system-ip**, **site-id**, **organization-name**, dan alamat **vBond**.",
                    en: "Control connections use **DTLS** (UDP 12346, the default) or **TLS**. Four values must be right: **system-ip**, **site-id**, **organization-name**, and the **vBond** address.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Bootstrap WAN Edge (IOS XE SD-WAN)", en: "WAN Edge bootstrap (IOS XE SD-WAN)" },
                  code: [
                    "system",
                    " system-ip             10.255.10.1",
                    " site-id               100",
                    " organization-name     \"LAB-ORG\"",
                    " vbond vbond.lab.example",
                    "!",
                    "interface Tunnel1",
                    " ip unnumbered GigabitEthernet1",
                    " tunnel source GigabitEthernet1",
                    " tunnel mode sdwan",
                    "!",
                    "sdwan",
                    " interface GigabitEthernet1",
                    "  tunnel-interface",
                    "   encapsulation ipsec",
                    "   color biz-internet",
                    "   allow-service sshd",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "OMP dan TLOC", en: "OMP and TLOCs" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**OMP** berjalan di dalam koneksi DTLS/TLS antara WAN Edge dan vSmart, mirip iBGP dengan route reflector. WAN Edge tidak pernah membentuk OMP satu sama lain.",
                    en: "**OMP** runs inside the DTLS/TLS connection between WAN Edges and vSmart, much like iBGP with a route reflector. WAN Edges never form OMP with each other.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Tiga jenis rute OMP", en: "Three OMP route types" },
                  head: [
                    { id: "Jenis", en: "Type" },
                    { id: "Isi", en: "Content" },
                  ],
                  rows: [
                    [
                      { id: "OMP route (vRoute)", en: "OMP route (vRoute)" },
                      {
                        id: "Prefix dari service VPN, dengan TLOC sebagai next hop",
                        en: "Service VPN prefixes, with a TLOC as next hop",
                      },
                    ],
                    [
                      { id: "TLOC route", en: "TLOC route" },
                      {
                        id: "Lokasi transport: system-ip, color, encapsulation, IP publik dan privat",
                        en: "Transport location: system-ip, color, encapsulation, public and private IP",
                      },
                    ],
                    [
                      { id: "Service route", en: "Service route" },
                      {
                        id: "Layanan seperti firewall untuk service chaining",
                        en: "Services such as a firewall for service chaining",
                      },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**TLOC** diidentifikasi oleh tiga nilai: **system-ip + color + encapsulation**. Color privat (`mpls`, `private1` sampai `private6`, `metro-ethernet`) memakai IP asli antar sesamanya. Color publik (`biz-internet`, `public-internet`, `lte`) memakai IP setelah NAT. Opsi `restrict` mencegah tunnel antar color yang berbeda.",
                    en: "A **TLOC** is identified by three values: **system-ip + color + encapsulation**. Private colors (`mpls`, `private1` to `private6`, `metro-ethernet`) use native IPs among themselves. Public colors (`biz-internet`, `public-internet`, `lte`) use the post-NAT IP. The `restrict` option blocks tunnels between different colors.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "**VPN 0** adalah transport VPN, **VPN 512** untuk manajemen out-of-band, dan VPN lainnya adalah service VPN untuk pengguna.",
                    en: "**VPN 0** is the transport VPN, **VPN 512** is out-of-band management, and the others are service VPNs for users.",
                  },
                },
              ],
            },
            {
              title: { id: "Template dan configuration group", en: "Templates and configuration groups" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Feature template** mengatur satu fungsi (misalnya VPN, interface, OMP). **Device template** menggabungkan beberapa feature template untuk satu model. Nilai dapat berupa **global**, **default**, atau **device-specific** (variabel). Jika perangkat kehilangan koneksi ke vManage setelah template diterapkan, konfigurasi **rollback** otomatis. **Configuration group** adalah pendekatan baru yang tidak terikat model perangkat.",
                    en: "A **feature template** configures one function (such as a VPN, interface, or OMP). A **device template** combines feature templates for one model. Values can be **global**, **default**, or **device-specific** (variables). If the device loses its vManage connection after a template push, it **rolls back** automatically. **Configuration groups** are the newer approach and are not tied to a device model.",
                  },
                },
              ],
            },
            {
              title: { id: "Kebijakan", en: "Policies" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Empat jenis kebijakan", en: "Four kinds of policy" },
                  head: [
                    { id: "Kebijakan", en: "Policy" },
                    { id: "Dijalankan di", en: "Runs on" },
                    { id: "Memengaruhi", en: "Affects" },
                  ],
                  rows: [
                    [
                      { id: "Centralized control policy", en: "Centralized control policy" },
                      { id: "vSmart", en: "vSmart" },
                      { id: "Rute OMP dan TLOC, topologi", en: "OMP and TLOC routes, topology" },
                    ],
                    [
                      { id: "Centralized data policy", en: "Centralized data policy" },
                      { id: "WAN Edge, dikirim lewat OMP", en: "WAN Edge, sent through OMP" },
                      { id: "Jalur trafik, NAT DIA, service chaining", en: "Traffic path, NAT DIA, service chaining" },
                    ],
                    [
                      { id: "App-aware routing policy", en: "App-aware routing policy" },
                      { id: "WAN Edge, dikirim lewat OMP", en: "WAN Edge, sent through OMP" },
                      { id: "Pemilihan tunnel berdasarkan SLA", en: "Tunnel choice by SLA" },
                    ],
                    [
                      { id: "Localized policy", en: "Localized policy" },
                      { id: "WAN Edge, lewat template", en: "WAN Edge, through templates" },
                      { id: "ACL, QoS, route policy lokal", en: "ACLs, QoS, local route policy" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Arah kebijakan dilihat dari **vSmart**: `in` berarti sebelum rute masuk ke tabel vSmart, `out` berarti sebelum dikirim ke site. **App-aware routing** memakai hasil **BFD** (loss, latency, jitter) per tunnel dan membandingkannya dengan **SLA class**.",
                    en: "Policy direction is seen from **vSmart**: `in` means before a route enters the vSmart table, `out` means before it is sent to a site. **App-aware routing** uses **BFD** results (loss, latency, jitter) per tunnel and compares them with an **SLA class**.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "vSmart: hub-and-spoke dan app-aware routing", en: "vSmart: hub-and-spoke and app-aware routing" },
                  code: [
                    "policy",
                    " lists",
                    "  site-list HUB",
                    "   site-id 100",
                    "  site-list SPOKES",
                    "   site-id 200-299",
                    "  vpn-list CORP",
                    "   vpn 10",
                    "  app-list VOICE-APPS",
                    "   app-family audio-video",
                    " sla-class VOICE-SLA",
                    "  loss 1",
                    "  latency 150",
                    "  jitter 30",
                    " app-route-policy AAR",
                    "  vpn-list CORP",
                    "   sequence 10",
                    "    match",
                    "     app-list VOICE-APPS",
                    "    action",
                    "     sla-class VOICE-SLA preferred-color mpls",
                    " control-policy SPOKE-VIEW",
                    "  sequence 10",
                    "   match tloc",
                    "    site-list HUB",
                    "   action accept",
                    "  sequence 20",
                    "   match route",
                    "    site-list HUB",
                    "   action accept",
                    "  default-action reject",
                    "apply-policy",
                    " site-list SPOKES",
                    "  control-policy SPOKE-VIEW out",
                    "  app-route-policy AAR",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show sdwan control connections",
              note: {
                id: "Koneksi ke vManage, vSmart, dan vBond; state harus up.",
                en: "Connections to vManage, vSmart, and vBond; the state must be up.",
              },
            },
            {
              cmd: "show sdwan control connection-history",
              note: {
                id: "Kode kesalahan, misalnya DCONFAIL (DTLS diblokir) atau CRTVERFL (sertifikat).",
                en: "Error codes, such as DCONFAIL (DTLS blocked) or CRTVERFL (certificate).",
              },
            },
            {
              cmd: "show sdwan omp peers",
              note: {
                id: "Sesi OMP ke vSmart serta jumlah rute yang dikirim dan diterima.",
                en: "OMP sessions to vSmart and counts of routes sent and received.",
              },
            },
            {
              cmd: "show sdwan omp routes",
              note: {
                id: "Kode C, I, R berarti chosen, installed, resolved.",
                en: "Codes C, I, R mean chosen, installed, resolved.",
              },
            },
            {
              cmd: "show sdwan bfd sessions",
              note: { id: "Tunnel data plane per pasangan TLOC.", en: "Data plane tunnels per TLOC pair." },
            },
            {
              cmd: "show sdwan app-route stats",
              note: {
                id: "Loss, latency, dan jitter rata-rata per tunnel.",
                en: "Average loss, latency, and jitter per tunnel.",
              },
            },
            {
              cmd: "show sdwan policy from-vsmart",
              note: {
                id: "Kebijakan terpusat yang sudah diterima WAN Edge.",
                en: "Centralized policy the WAN Edge has received.",
              },
            },
          ],
          takeaways: [
            { id: "TLOC = system-ip + color + encapsulation.", en: "TLOC = system-ip + color + encapsulation." },
            {
              id: "vSmart menjalankan control policy; WAN Edge menjalankan data policy dan app-route policy.",
              en: "vSmart executes control policy; the WAN Edge executes data and app-route policy.",
            },
            {
              id: "Jika vSmart mati, WAN Edge tetap meneruskan trafik memakai rute terakhir selama graceful restart (default 12 jam).",
              en: "If vSmart fails, WAN Edges keep forwarding with the last known routes during graceful restart (12 hours by default).",
            },
            {
              id: "BFD selalu aktif di setiap tunnel dan menjadi sumber data app-aware routing.",
              en: "BFD always runs on every tunnel and feeds app-aware routing.",
            },
            {
              id: "Periksa berurutan: control connections, OMP peers, BFD sessions, lalu rute.",
              en: "Check in order: control connections, OMP peers, BFD sessions, then routes.",
            },
          ],
          lab: {
            title: { id: "Dua transport dengan app-aware routing", en: "Two transports with app-aware routing" },
            goal: {
              id: "HUB dan BR1 terhubung lewat MPLS dan internet. Controller hanya terjangkau lewat internet, sehingga MPLS memakai `max-control-connections 0`. vSmart memilih MPLS untuk suara selama SLA terpenuhi.",
              en: "HUB and BR1 connect over MPLS and the internet. The controllers are reachable only over the internet, so MPLS uses `max-control-connections 0`. vSmart selects MPLS for voice as long as the SLA is met.",
            },
            topology: {
              height: 420,
              nodes: [
                {
                  name: "CTRL",
                  type: "controller",
                  x: 400,
                  y: 60,
                  notes: ["vManage 192.0.2.10", "vSmart 192.0.2.11", "vBond 192.0.2.12"],
                },
                {
                  name: "INET",
                  type: "cloud",
                  x: 400,
                  y: 205,
                  notes: ["biz-internet"],
                },
                {
                  name: "MPLS",
                  type: "cloud",
                  x: 400,
                  y: 345,
                  notes: ["mpls"],
                },
                {
                  name: "HUB",
                  type: "router",
                  x: 150,
                  y: 275,
                  notes: ["Site 100", "10.255.10.1", "LAN 10.1.10.0/24"],
                },
                {
                  name: "BR1",
                  type: "router",
                  x: 650,
                  y: 275,
                  notes: ["Site 201", "10.255.20.1", "LAN 10.2.10.0/24"],
                },
              ],
              links: [
                {
                  a: "CTRL",
                  b: "INET",
                },
                {
                  a: "HUB",
                  b: "INET",
                  aPort: "Gi2",
                  net: "203.0.113.0/30",
                },
                {
                  a: "INET",
                  b: "BR1",
                  bPort: "Gi2",
                  net: "198.51.100.0/30",
                },
                {
                  a: "HUB",
                  b: "MPLS",
                  aPort: "Gi1",
                  net: "172.16.1.0/30",
                },
                {
                  a: "MPLS",
                  b: "BR1",
                  bPort: "Gi1",
                  net: "172.16.2.0/30",
                },
              ],
            },
            configs: [
              {
                device: "HUB",
                code: [
                  "system",
                  " system-ip             10.255.10.1",
                  " site-id               100",
                  " organization-name     \"LAB-ORG\"",
                  " vbond 192.0.2.12",
                  "!",
                  "hostname HUB",
                  "!",
                  "vrf definition 10",
                  " rd 1:10",
                  " address-family ipv4",
                  " exit-address-family",
                  "!",
                  "interface GigabitEthernet1",
                  " description MPLS transport",
                  " ip address 172.16.1.2 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet2",
                  " description Internet transport",
                  " ip address 203.0.113.2 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet3",
                  " description LAN, service VPN 10",
                  " vrf forwarding 10",
                  " ip address 10.1.10.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "interface Tunnel1",
                  " ip unnumbered GigabitEthernet1",
                  " tunnel source GigabitEthernet1",
                  " tunnel mode sdwan",
                  "interface Tunnel2",
                  " ip unnumbered GigabitEthernet2",
                  " tunnel source GigabitEthernet2",
                  " tunnel mode sdwan",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 172.16.1.1",
                  "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
                  "!",
                  "sdwan",
                  " interface GigabitEthernet1",
                  "  tunnel-interface",
                  "   encapsulation ipsec",
                  "   color mpls restrict",
                  "   max-control-connections 0",
                  " interface GigabitEthernet2",
                  "  tunnel-interface",
                  "   encapsulation ipsec",
                  "   color biz-internet",
                  " omp",
                  "  no shutdown",
                  "  address-family ipv4",
                  "   advertise connected",
                ].join('\n'),
              },
              {
                device: "BR1",
                code: [
                  "system",
                  " system-ip             10.255.20.1",
                  " site-id               201",
                  " organization-name     \"LAB-ORG\"",
                  " vbond 192.0.2.12",
                  "!",
                  "hostname BR1",
                  "!",
                  "vrf definition 10",
                  " rd 1:10",
                  " address-family ipv4",
                  " exit-address-family",
                  "!",
                  "interface GigabitEthernet1",
                  " description MPLS transport",
                  " ip address 172.16.2.2 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet2",
                  " description Internet transport",
                  " ip address 198.51.100.2 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet3",
                  " description LAN, service VPN 10",
                  " vrf forwarding 10",
                  " ip address 10.2.10.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "interface Tunnel1",
                  " ip unnumbered GigabitEthernet1",
                  " tunnel source GigabitEthernet1",
                  " tunnel mode sdwan",
                  "interface Tunnel2",
                  " ip unnumbered GigabitEthernet2",
                  " tunnel source GigabitEthernet2",
                  " tunnel mode sdwan",
                  "!",
                  "ip route 0.0.0.0 0.0.0.0 172.16.2.1",
                  "ip route 0.0.0.0 0.0.0.0 198.51.100.1",
                  "!",
                  "sdwan",
                  " interface GigabitEthernet1",
                  "  tunnel-interface",
                  "   encapsulation ipsec",
                  "   color mpls restrict",
                  "   max-control-connections 0",
                  " interface GigabitEthernet2",
                  "  tunnel-interface",
                  "   encapsulation ipsec",
                  "   color biz-internet",
                  " omp",
                  "  no shutdown",
                  "  address-family ipv4",
                  "   advertise connected",
                ].join('\n'),
              },
              {
                device: "CTRL",
                title: { id: "Kebijakan terpusat di vSmart", en: "Centralized policy on vSmart" },
                code: [
                  "! Centralized policy on vSmart",
                  "policy",
                  " lists",
                  "  site-list ALL-SITES",
                  "   site-id 100",
                  "   site-id 201",
                  "  vpn-list CORP",
                  "   vpn 10",
                  "  app-list VOICE-APPS",
                  "   app-family audio-video",
                  " sla-class VOICE-SLA",
                  "  loss    1",
                  "  latency 150",
                  "  jitter  30",
                  " app-route-policy AAR",
                  "  vpn-list CORP",
                  "   sequence 10",
                  "    match",
                  "     app-list VOICE-APPS",
                  "    action",
                  "     sla-class VOICE-SLA preferred-color mpls",
                  "!",
                  "apply-policy",
                  " site-list ALL-SITES",
                  "  app-route-policy AAR",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show sdwan control connections` di BR1 menampilkan koneksi ke vSmart dan vManage lewat biz-internet dengan state up.",
                en: "`show sdwan control connections` on BR1 shows connections to vSmart and vManage over biz-internet with state up.",
              },
              {
                id: "`show sdwan bfd sessions` menampilkan dua tunnel ke 10.255.10.1: mpls ke mpls dan biz-internet ke biz-internet.",
                en: "`show sdwan bfd sessions` shows two tunnels to 10.255.10.1: mpls to mpls and biz-internet to biz-internet.",
              },
              {
                id: "`show sdwan omp routes` di BR1 menampilkan 10.1.10.0/24 dengan kode C,I,R untuk kedua color.",
                en: "`show sdwan omp routes` on BR1 shows 10.1.10.0/24 with codes C,I,R for both colors.",
              },
              {
                id: "Tambahkan delay di jalur MPLS. Setelah SLA terlewati, trafik suara pindah ke biz-internet.",
                en: "Add delay on the MPLS path. Once the SLA is violated, voice traffic moves to biz-internet.",
              },
            ],
          },
          quiz: [
            {
              q: { id: "Tiga nilai apa yang mengidentifikasi sebuah TLOC?", en: "Which three values identify a TLOC?" },
              options: [
                { id: "System-ip, color, encapsulation", en: "System-ip, color, encapsulation" },
                { id: "Router-id, area, color", en: "Router-id, area, color" },
                { id: "IP publik, port, site-id", en: "Public IP, port, site-id" },
                { id: "Site-id, VPN, system-ip", en: "Site-id, VPN, system-ip" },
              ],
              answer: 0,
              why: {
                id: "Kombinasi ketiganya unik untuk setiap titik koneksi transport. IP publik dan privat adalah atribut dari TLOC.",
                en: "The combination is unique for each transport attachment. Public and private IPs are attributes of the TLOC.",
              },
            },
            {
              q: {
                id: "Dengan siapa WAN Edge membentuk sesi OMP?",
                en: "With which component does a WAN Edge form OMP sessions?",
              },
              options: [
                { id: "vManage", en: "vManage" },
                { id: "vSmart", en: "vSmart" },
                { id: "vBond", en: "vBond" },
                { id: "WAN Edge lain", en: "Other WAN Edges" },
              ],
              answer: 1,
              why: {
                id: "vSmart berperan seperti route reflector. Antar WAN Edge hanya ada tunnel IPsec dan BFD.",
                en: "vSmart acts like a route reflector. Between WAN Edges there are only IPsec tunnels and BFD.",
              },
            },
            {
              q: {
                id: "VPN mana yang memuat interface transport ke MPLS dan internet?",
                en: "Which VPN holds the transport interfaces toward MPLS and the internet?",
              },
              options: [
                { id: "VPN 0", en: "VPN 0" },
                { id: "VPN 65535", en: "VPN 65535" },
                { id: "VPN 1", en: "VPN 1" },
                { id: "VPN 512", en: "VPN 512" },
              ],
              answer: 0,
              why: {
                id: "VPN 0 adalah transport VPN. VPN 512 untuk manajemen out-of-band, dan service VPN memakai nomor lainnya.",
                en: "VPN 0 is the transport VPN. VPN 512 is for out-of-band management, and service VPNs use other numbers.",
              },
            },
            {
              q: {
                id: "Komponen mana yang memberi tahu WAN Edge bahwa ia berada di belakang NAT?",
                en: "Which component tells a WAN Edge that it is behind NAT?",
              },
              options: [
                { id: "vBond", en: "vBond" },
                { id: "vManage", en: "vManage" },
                { id: "vSmart", en: "vSmart" },
                { id: "Catalyst Center", en: "Catalyst Center" },
              ],
              answer: 0,
              why: {
                id: "vBond membandingkan IP sumber paket dengan IP yang dilaporkan perangkat. Karena itu vBond harus terjangkau lewat IP publik.",
                en: "vBond compares the packet's source IP with the IP the device reports. This is why vBond must be reachable on a public IP.",
              },
            },
            {
              q: {
                id: "Control connection gagal dengan kode DCONFAIL. Apa yang diperiksa lebih dulu?",
                en: "A control connection fails with the code DCONFAIL. What do you check first?",
              },
              options: [
                { id: "SLA class pada kebijakan", en: "The SLA class in the policy" },
                { id: "Nomor AS di OMP", en: "The AS number in OMP" },
                { id: "Color TLOC di lokasi lain", en: "The TLOC color at another site" },
                { id: "Firewall yang memblokir UDP 12346", en: "A firewall blocking UDP 12346" },
              ],
              answer: 3,
              why: {
                id: "DCONFAIL berarti koneksi DTLS tidak terbentuk, biasanya karena masalah jangkauan atau port diblokir. Masalah sertifikat memakai kode lain seperti CRTVERFL.",
                en: "DCONFAIL means the DTLS connection failed, usually because of reachability or a blocked port. Certificate problems use other codes, such as CRTVERFL.",
              },
            },
            {
              q: {
                id: "Di mana centralized control policy dieksekusi?",
                en: "Where is a centralized control policy executed?",
              },
              options: [
                { id: "Di vSmart", en: "On vSmart" },
                { id: "Di vBond", en: "On vBond" },
                { id: "Di ISE", en: "On ISE" },
                { id: "Di WAN Edge", en: "On the WAN Edge" },
              ],
              answer: 0,
              why: {
                id: "Control policy mengubah rute OMP dan TLOC di vSmart sebelum disebarkan. WAN Edge hanya menerima hasilnya.",
                en: "Control policy changes OMP and TLOC routes on vSmart before they are distributed. WAN Edges see only the result.",
              },
            },
            {
              q: {
                id: "Kebijakan mana yang memilih tunnel berdasarkan loss, latency, dan jitter?",
                en: "Which policy selects a tunnel by loss, latency, and jitter?",
              },
              options: [
                { id: "Localized route policy", en: "Localized route policy" },
                { id: "VPN membership policy", en: "VPN membership policy" },
                { id: "Centralized control policy", en: "Centralized control policy" },
                { id: "App-aware routing policy", en: "App-aware routing policy" },
              ],
              answer: 3,
              why: {
                id: "App-aware routing membandingkan statistik BFD dengan SLA class. Control policy hanya memanipulasi rute.",
                en: "App-aware routing compares BFD statistics with an SLA class. Control policy only manipulates routes.",
              },
            },
            {
              q: {
                id: "Kebijakan apa yang dipakai untuk QoS dan ACL pada interface WAN Edge?",
                en: "Which policy is used for QoS and ACLs on a WAN Edge interface?",
              },
              options: [
                { id: "VPN membership policy", en: "VPN membership policy" },
                { id: "Localized policy", en: "Localized policy" },
                { id: "App-aware routing policy", en: "App-aware routing policy" },
                { id: "Centralized control policy", en: "Centralized control policy" },
              ],
              answer: 1,
              why: {
                id: "Localized policy dikirim vManage sebagai bagian dari konfigurasi perangkat dan tidak melewati OMP.",
                en: "vManage delivers localized policy as part of the device configuration, without OMP.",
              },
            },
            {
              q: {
                id: "Spoke hanya boleh menerima rute dan TLOC dari hub. Bagaimana kebijakan diterapkan?",
                en: "Spokes should receive routes and TLOCs only from the hub. How is the policy applied?",
              },
              options: [
                { id: "ACL inbound di VPN 512", en: "An inbound ACL in VPN 512" },
                { id: "Data policy from-service di hub", en: "A from-service data policy at the hub" },
                { id: "Control policy arah in dari site-list hub", en: "Control policy, in, from the hub site-list" },
                { id: "Control policy arah out ke site-list spoke", en: "Control policy, out, to the spoke site-list" },
              ],
              answer: 3,
              why: {
                id: "Arah dilihat dari vSmart. Arah out menyaring apa yang dikirim ke spoke, sementara hub tetap melihat semuanya.",
                en: "Direction is seen from vSmart. An out policy filters what spokes receive, while the hub still sees everything.",
              },
            },
            {
              q: {
                id: "Semua vSmart tidak terjangkau. Apa yang terjadi pada trafik antar site?",
                en: "All vSmart controllers become unreachable. What happens to site-to-site traffic?",
              },
              options: [
                { id: "Dialihkan ke vBond", en: "It is redirected to vBond" },
                { id: "Berjalan tanpa enkripsi", en: "It continues without encryption" },
                { id: "Tetap berjalan selama timer graceful restart", en: "It continues during the graceful restart timer" },
                { id: "Langsung terputus", en: "It stops at once" },
              ],
              answer: 2,
              why: {
                id: "WAN Edge menyimpan rute OMP selama 12 jam secara default. Data plane terpisah dari control plane, sehingga tunnel tetap hidup.",
                en: "WAN Edges keep OMP routes for 12 hours by default. The data plane is separate from the control plane, so tunnels stay up.",
              },
            },
            {
              q: {
                id: "Fungsi opsi restrict pada color TLOC adalah?",
                en: "What does the restrict option on a TLOC color do?",
              },
              options: [
                { id: "Menolak semua koneksi vManage", en: "Rejects all vManage connections" },
                { id: "Membatasi bandwidth pada interface", en: "Limits bandwidth on the interface" },
                { id: "Menonaktifkan BFD pada tunnel", en: "Disables BFD on the tunnel" },
                { id: "Hanya membentuk tunnel ke color yang sama", en: "Builds tunnels only to the same color" },
              ],
              answer: 3,
              why: {
                id: "Tanpa restrict, WAN Edge mencoba full mesh antar semua color, termasuk MPLS ke internet yang mungkin tidak terhubung.",
                en: "Without restrict, a WAN Edge tries a full mesh between all colors, including MPLS to internet, which may not be connected.",
              },
            },
            {
              q: {
                id: "Dua WAN Edge sama-sama memakai color mpls. Alamat mana yang dipakai untuk tunnel di antaranya?",
                en: "Two WAN Edges both use the color mpls. Which address do they use for the tunnel between them?",
              },
              options: [
                { id: "IP publik setelah NAT", en: "The public, post-NAT IP" },
                { id: "System-ip", en: "The system-ip" },
                { id: "IP vBond", en: "The vBond IP" },
                { id: "IP privat (asli)", en: "The private (native) IP" },
              ],
              answer: 3,
              why: {
                id: "Color privat ke color privat memakai IP privat. Jika salah satu color publik, keduanya memakai IP publik.",
                en: "Private color to private color uses private IPs. If either color is public, they use the public IP.",
              },
            },
            {
              q: {
                id: "Template yang salah membuat WAN Edge kehilangan koneksi ke vManage. Apa yang terjadi?",
                en: "A faulty template makes a WAN Edge lose its connection to vManage. What happens?",
              },
              options: [
                { id: "Perangkat kembali ke pengaturan pabrik", en: "The device returns to factory settings" },
                {
                  id: "Perangkat rollback ke konfigurasi sebelumnya",
                  en: "The device rolls back to the previous configuration",
                },
                { id: "vSmart mengirim konfigurasi cadangan", en: "vSmart sends a backup configuration" },
                { id: "Perangkat menunggu perbaikan lewat console", en: "The device waits for a console fix" },
              ],
              answer: 1,
              why: {
                id: "Timer rollback (default sekitar 5 menit) memulihkan konfigurasi lama jika control connection tidak kembali.",
                en: "A rollback timer (about 5 minutes by default) restores the old configuration if the control connection does not return.",
              },
            },
            {
              q: {
                id: "Satu feature template dipakai di 50 cabang dengan IP berbeda. Jenis nilai apa yang dipakai untuk IP?",
                en: "One feature template serves 50 branches with different IPs. Which value type is used for the IP?",
              },
              options: [
                { id: "Device-specific", en: "Device-specific" },
                { id: "Restrict", en: "Restrict" },
                { id: "Global", en: "Global" },
                { id: "Default", en: "Default" },
              ],
              answer: 0,
              why: {
                id: "Device-specific membuat variabel yang diisi per perangkat, misalnya lewat file CSV. Global berarti nilai yang sama untuk semua.",
                en: "Device-specific creates a variable filled in per device, for example from a CSV file. Global means the same value everywhere.",
              },
            },
            {
              q: { id: "Apa yang diukur BFD di tunnel SD-WAN?", en: "What does BFD measure on SD-WAN tunnels?" },
              options: [
                { id: "Pemakaian CPU vSmart", en: "vSmart CPU usage" },
                { id: "Jumlah pengguna per site", en: "The number of users per site" },
                { id: "Liveness, loss, latency, dan jitter", en: "Liveness, loss, latency, and jitter" },
                { id: "Hanya status up atau down", en: "Only up or down state" },
              ],
              answer: 2,
              why: {
                id: "BFD SD-WAN berjalan di dalam IPsec dan mengukur kualitas jalur, tidak hanya mendeteksi putusnya link.",
                en: "SD-WAN BFD runs inside IPsec and measures path quality, not just link failure.",
              },
            },
            {
              q: {
                id: "Trafik tamu harus langsung ke internet dari cabang. Kebijakan apa yang mengaturnya per aplikasi atau subnet?",
                en: "Guest traffic must go straight to the internet from the branch. Which policy controls this per application or subnet?",
              },
              options: [
                { id: "Control policy dengan aksi reject", en: "Control policy with a reject action" },
                { id: "Centralized data policy dengan aksi NAT", en: "Centralized data policy with a NAT action" },
                { id: "Route policy OSPF di service VPN", en: "An OSPF route policy in the service VPN" },
                { id: "App-route policy dengan SLA class", en: "App-route policy with an SLA class" },
              ],
              answer: 1,
              why: {
                id: "Data policy mencocokkan paket lalu mengirimnya ke VPN 0 dengan nat use-vpn 0. Control policy tidak melihat paket pengguna.",
                en: "A data policy matches packets and sends them to VPN 0 with nat use-vpn 0. Control policy never sees user packets.",
              },
            },
            {
              q: {
                id: "show sdwan omp routes menampilkan rute dengan status Inv,U. Apa artinya?",
                en: "show sdwan omp routes displays a route with status Inv,U. What does it mean?",
              },
              options: [
                { id: "Rute dipilih dan dipasang", en: "The route is chosen and installed" },
                { id: "TLOC next hop tidak ter-resolve", en: "The next-hop TLOC is unresolved" },
                { id: "Rute berasal dari OSPF", en: "The route comes from OSPF" },
                { id: "Rute ditolak oleh ACL", en: "An ACL denies the route" },
              ],
              answer: 1,
              why: {
                id: "U berarti TLOC unresolved, biasanya karena sesi BFD ke TLOC itu down. Rute sehat menampilkan C,I,R.",
                en: "U means TLOC unresolved, usually because the BFD session to that TLOC is down. A healthy route shows C,I,R.",
              },
            },
            {
              q: {
                id: "Bagaimana kunci enkripsi IPsec dibagikan antar WAN Edge?",
                en: "How are IPsec encryption keys shared between WAN Edges?",
              },
              options: [
                { id: "Lewat IKEv2 antar WAN Edge", en: "Through IKEv2 between WAN Edges" },
                { id: "Lewat vBond memakai HTTPS", en: "Through vBond using HTTPS" },
                { id: "Lewat vSmart memakai OMP", en: "Through vSmart using OMP" },
                { id: "Lewat pre-shared key manual", en: "Through manual pre-shared keys" },
              ],
              answer: 2,
              why: {
                id: "Setiap WAN Edge membuat kuncinya sendiri dan mengirimnya bersama TLOC route. IKE tidak diperlukan, sehingga fabric mudah berkembang.",
                en: "Each WAN Edge generates its own keys and sends them with its TLOC routes. No IKE is needed, which makes the fabric scale.",
              },
            },
            {
              q: {
                id: "Site dengan dua WAN Edge masing-masing punya satu transport. Fitur apa yang membuat keduanya memakai kedua transport?",
                en: "A site has two WAN Edges with one transport each. Which feature lets both use both transports?",
              },
              options: [
                { id: "Service chaining", en: "Service chaining" },
                { id: "VPN membership", en: "VPN membership" },
                { id: "TLOC extension", en: "TLOC extension" },
                { id: "VRRP tracking", en: "VRRP tracking" },
              ],
              answer: 2,
              why: {
                id: "TLOC extension meneruskan transport satu router ke router lain lewat link di antara keduanya.",
                en: "TLOC extension passes one router's transport to the other across the link between them.",
              },
            },
            {
              q: {
                id: "Bagaimana WAN Edge mencegah loop saat rute OMP diredistribusikan ke OSPF di site dengan dua router?",
                en: "How do WAN Edges prevent loops when OMP routes are redistributed into OSPF at a dual-router site?",
              },
              options: [
                { id: "Menonaktifkan OMP di satu router", en: "Disabling OMP on one router" },
                { id: "STP di service VPN", en: "STP in the service VPN" },
                { id: "DN bit pada rute OSPF", en: "The DN bit on OSPF routes" },
                { id: "Menaikkan hello timer OSPF", en: "Raising the OSPF hello timer" },
              ],
              answer: 2,
              why: {
                id: "WAN Edge memasang DN bit pada rute dari OMP. Router kedua mengenali bit itu dan tidak mengembalikan rute ke OMP.",
                en: "The WAN Edge sets the DN bit on routes from OMP. The second router recognizes it and does not send the route back into OMP.",
              },
            },
          ],
        },
        {
          id: "ccie-4",
          title: { id: "Transport, Security, dan Telemetry", en: "Transport, Security, and Telemetry" },
          summary: {
            id: "DMVPN dengan IPsec, QoS lanjut, 802.1X dan NAC, API controller, serta streaming telemetry.",
            en: "DMVPN with IPsec, advanced QoS, 802.1X and NAC, controller APIs, and streaming telemetry.",
          },
          sections: [
            {
              title: { id: "DMVPN dan IPsec", en: "DMVPN and IPsec" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**DMVPN** menggabungkan **mGRE** (satu interface tunnel untuk banyak tetangga), **NHRP** (memetakan IP tunnel ke IP publik, seperti ARP untuk WAN), dan **IPsec**. Spoke mendaftar ke hub (NHS), lalu dapat membuat tunnel langsung ke spoke lain.",
                    en: "**DMVPN** combines **mGRE** (one tunnel interface for many neighbors), **NHRP** (maps tunnel IPs to public IPs, like ARP for the WAN), and **IPsec**. Spokes register with the hub (NHS) and can then build direct tunnels to other spokes.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Tiga fase DMVPN", en: "The three DMVPN phases" },
                  head: [
                    { id: "Fase", en: "Phase" },
                    { id: "Spoke ke spoke", en: "Spoke to spoke" },
                    { id: "Summarization di hub", en: "Hub summarization" },
                    { id: "Kunci konfigurasi", en: "Key configuration" },
                  ],
                  rows: [
                    [
                      { id: "1", en: "1" },
                      { id: "Selalu lewat hub", en: "Always through the hub" },
                      { id: "Ya", en: "Yes" },
                      { id: "Spoke memakai GRE point-to-point", en: "Spokes use point-to-point GRE" },
                    ],
                    [
                      { id: "2", en: "2" },
                      { id: "Langsung", en: "Direct" },
                      { id: "Tidak, next hop harus dipertahankan", en: "No, the next hop must be preserved" },
                      { id: "mGRE di spoke; EIGRP `no ip next-hop-self`", en: "mGRE on spokes; EIGRP `no ip next-hop-self`" },
                    ],
                    [
                      { id: "3", en: "3" },
                      { id: "Langsung", en: "Direct" },
                      { id: "Ya", en: "Yes" },
                      {
                        id: "`ip nhrp redirect` di hub, `ip nhrp shortcut` di spoke",
                        en: "`ip nhrp redirect` on the hub, `ip nhrp shortcut` on spokes",
                      },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "DMVPN Phase 3 dengan IPsec", en: "DMVPN Phase 3 with IPsec" },
                  code: [
                    "! Hub",
                    "HUB(config)# interface Tunnel100",
                    "HUB(config-if)# ip address 10.100.0.1 255.255.255.0",
                    "HUB(config-if)# ip mtu 1400",
                    "HUB(config-if)# ip tcp adjust-mss 1360",
                    "HUB(config-if)# ip nhrp network-id 100",
                    "HUB(config-if)# ip nhrp map multicast dynamic",
                    "HUB(config-if)# ip nhrp redirect",
                    "HUB(config-if)# no ip split-horizon eigrp 100",
                    "HUB(config-if)# tunnel source GigabitEthernet1",
                    "HUB(config-if)# tunnel mode gre multipoint",
                    "HUB(config-if)# tunnel key 100",
                    "HUB(config-if)# tunnel protection ipsec profile DMVPN-PROF",
                    "! Spoke",
                    "SPOKE(config)# interface Tunnel100",
                    "SPOKE(config-if)# ip address 10.100.0.11 255.255.255.0",
                    "SPOKE(config-if)# ip nhrp network-id 100",
                    "SPOKE(config-if)# ip nhrp nhs 10.100.0.1 nbma 203.0.113.1 multicast",
                    "SPOKE(config-if)# ip nhrp shortcut",
                    "SPOKE(config-if)# tunnel source GigabitEthernet1",
                    "SPOKE(config-if)# tunnel mode gre multipoint",
                    "SPOKE(config-if)# tunnel key 100",
                    "SPOKE(config-if)# tunnel protection ipsec profile DMVPN-PROF",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "**Front-door VRF (FVRF)** menaruh interface WAN di VRF sendiri, sehingga default route internet tidak bentrok dengan default route di dalam tunnel dan recursive routing tidak terjadi.",
                    en: "A **front-door VRF (FVRF)** puts the WAN interface in its own VRF, so the internet default route does not clash with the one inside the tunnel and recursive routing cannot occur.",
                  },
                },
              ],
            },
            {
              title: { id: "QoS lanjut", en: "Advanced QoS" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Jika kecepatan port (1 Gbps) lebih tinggi dari kecepatan kontrak (100 Mbps), antrean tidak pernah terbentuk di router dan ISP yang membuang paket. Solusinya **hierarchical QoS**: policy induk melakukan **shaping** ke 100 Mbps, policy anak membagi bandwidth di dalamnya.",
                    en: "When the port speed (1 Gbps) exceeds the contracted rate (100 Mbps), queues never form on the router and the ISP drops packets instead. The fix is **hierarchical QoS**: a parent policy **shapes** to 100 Mbps, and a child policy divides the bandwidth inside it.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Hierarchical QoS dan per-tunnel QoS", en: "Hierarchical QoS and per-tunnel QoS" },
                  code: [
                    "HUB(config)# policy-map CHILD",
                    "HUB(config-pmap)# class VOICE",
                    "HUB(config-pmap-c)# priority percent 20",
                    "HUB(config-pmap)# class class-default",
                    "HUB(config-pmap-c)# fair-queue",
                    "HUB(config)# policy-map SHAPE-100M",
                    "HUB(config-pmap)# class class-default",
                    "HUB(config-pmap-c)# shape average 100000000",
                    "HUB(config-pmap-c)# service-policy CHILD",
                    "HUB(config)# interface Tunnel100",
                    "HUB(config-if)# nhrp map group BRANCH-100M service-policy output SHAPE-100M",
                    "!",
                    "SPOKE(config)# interface Tunnel100",
                    "SPOKE(config-if)# nhrp group BRANCH-100M",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "Jika GRE dan IPsec menyembunyikan header asli, IOS menyalin ToS/DSCP ke header luar secara otomatis. Untuk mencocokkan IP atau port asli, gunakan `qos pre-classify`.",
                    en: "GRE and IPsec hide the original header, but IOS copies the ToS/DSCP to the outer header automatically. To match on the original IP or port, use `qos pre-classify`.",
                  },
                },
              ],
            },
            {
              title: { id: "802.1X dan NAC", en: "802.1X and NAC" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Peran dan tahap penerapan 802.1X", en: "802.1X roles and deployment stages" },
                  head: [
                    { id: "Istilah", en: "Term" },
                    { id: "Penjelasan", en: "Explanation" },
                  ],
                  rows: [
                    [
                      { id: "Supplicant", en: "Supplicant" },
                      { id: "Klien yang meminta akses", en: "The client requesting access" },
                    ],
                    [
                      { id: "Authenticator", en: "Authenticator" },
                      { id: "Switch atau WLC", en: "The switch or WLC" },
                    ],
                    [
                      { id: "Authentication server", en: "Authentication server" },
                      { id: "RADIUS, misalnya ISE", en: "RADIUS, such as ISE" },
                    ],
                    [
                      { id: "Monitor mode", en: "Monitor mode" },
                      { id: "Autentikasi dicatat, tetapi akses tetap terbuka", en: "Authentication is logged, access stays open" },
                    ],
                    [
                      { id: "Low-impact mode", en: "Low-impact mode" },
                      { id: "Akses terbatas oleh ACL sebelum autentikasi", en: "Access limited by an ACL before authentication" },
                    ],
                    [
                      { id: "Closed mode", en: "Closed mode" },
                      { id: "Hanya EAPoL sebelum autentikasi", en: "Only EAPoL before authentication" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "**MAB** dipakai untuk perangkat tanpa supplicant seperti printer. **CoA** (RADIUS Change of Authorization, UDP 1700 di Cisco) memungkinkan ISE mengubah akses sesi yang sudah berjalan, misalnya setelah posture check. **EAP-TLS** memakai sertifikat di dua sisi dan merupakan metode terkuat.",
                    en: "**MAB** serves devices without a supplicant, such as printers. **CoA** (RADIUS Change of Authorization, UDP 1700 on Cisco) lets ISE change access for a live session, for example after a posture check. **EAP-TLS** uses certificates on both sides and is the strongest method.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "802.1X dengan MAB di access port", en: "802.1X with MAB on an access port" },
                  code: [
                    "SW1(config)# aaa new-model",
                    "SW1(config)# aaa authentication dot1x default group radius",
                    "SW1(config)# aaa authorization network default group radius",
                    "SW1(config)# aaa server radius dynamic-author",
                    "SW1(config-locsvr-da-radius)# client 10.10.1.20 server-key RadiusLab",
                    "SW1(config)# dot1x system-auth-control",
                    "SW1(config)# interface GigabitEthernet1/0/5",
                    "SW1(config-if)# switchport mode access",
                    "SW1(config-if)# authentication host-mode multi-domain",
                    "SW1(config-if)# authentication order dot1x mab",
                    "SW1(config-if)# authentication priority dot1x mab",
                    "SW1(config-if)# authentication port-control auto",
                    "SW1(config-if)# mab",
                    "SW1(config-if)# dot1x pae authenticator",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "API controller", en: "Controller APIs" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**vManage API** memakai sesi: login ke `/j_security_check`, simpan cookie `JSESSIONID`, ambil token XSRF dari `/dataservice/client/token`, lalu sertakan `X-XSRF-TOKEN` pada permintaan yang mengubah data. **Catalyst Center API** memakai token: POST ke `/dna/system/api/v1/auth/token` dengan basic auth, lalu kirim `X-Auth-Token`. Operasi yang mengubah data berjalan asinkron dan mengembalikan **taskId**.",
                    en: "The **vManage API** is session-based: log in at `/j_security_check`, keep the `JSESSIONID` cookie, get an XSRF token from `/dataservice/client/token`, and include `X-XSRF-TOKEN` on requests that change data. The **Catalyst Center API** is token-based: POST to `/dna/system/api/v1/auth/token` with basic auth, then send `X-Auth-Token`. Operations that change data run asynchronously and return a **taskId**.",
                  },
                },
                {
                  type: "code",
                  lang: "py",
                  title: {
                    id: "Daftar perangkat dari vManage dan Catalyst Center",
                    en: "Listing devices from vManage and Catalyst Center",
                  },
                  code: [
                    "import requests",
                    "",
                    "# vManage: cookie-based session",
                    "VMANAGE = \"https://vmanage.lab.example\"",
                    "s = requests.Session()",
                    "s.verify = \"lab-ca.pem\"",
                    "login = s.post(VMANAGE + \"/j_security_check\",",
                    "               data={\"j_username\": \"api\", \"j_password\": \"LabApi123\"})",
                    "if login.text.lstrip().startswith(\"<\"):",
                    "    raise SystemExit(\"vManage login failed\")",
                    "for d in s.get(VMANAGE + \"/dataservice/device\").json()[\"data\"]:",
                    "    print(d[\"host-name\"], d[\"reachability\"])",
                    "",
                    "# Catalyst Center: token",
                    "CATC = \"https://catc.lab.example\"",
                    "r = requests.post(CATC + \"/dna/system/api/v1/auth/token\",",
                    "                  auth=(\"api\", \"LabApi123\"), verify=\"lab-ca.pem\")",
                    "r.raise_for_status()",
                    "headers = {\"X-Auth-Token\": r.json()[\"Token\"]}",
                    "devices = requests.get(CATC + \"/dna/intent/api/v1/network-device\",",
                    "                       headers=headers, verify=\"lab-ca.pem\").json()",
                    "for d in devices[\"response\"]:",
                    "    print(d[\"hostname\"], d[\"managementIpAddress\"])",
                  ].join('\n'),
                },
              ],
            },
            {
              title: { id: "Streaming telemetry", en: "Streaming telemetry" },
              blocks: [
                {
                  type: "table",
                  caption: { id: "Dial-in dibandingkan dial-out", en: "Dial-in compared with dial-out" },
                  head: [
                    { id: "Aspek", en: "Aspect" },
                    { id: "Dial-in (dynamic)", en: "Dial-in (dynamic)" },
                    { id: "Dial-out (configured)", en: "Dial-out (configured)" },
                  ],
                  rows: [
                    [
                      { id: "Yang memulai", en: "Initiated by" },
                      { id: "Collector", en: "Collector" },
                      { id: "Perangkat", en: "Device" },
                    ],
                    [
                      { id: "Bertahan setelah reload", en: "Survives a reload" },
                      { id: "Tidak", en: "No" },
                      { id: "Ya, tersimpan di konfigurasi", en: "Yes, stored in the configuration" },
                    ],
                    [
                      { id: "Transport", en: "Transport" },
                      { id: "NETCONF, gNMI", en: "NETCONF, gNMI" },
                      { id: "gRPC (kvGPB)", en: "gRPC (kvGPB)" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Langganan **periodic** mengirim data pada interval tetap (cocok untuk counter dan CPU). Langganan **on-change** mengirim hanya saat nilai berubah (cocok untuk status interface). Interval di IOS XE ditulis dalam **centisecond**, jadi 1000 berarti 10 detik.",
                    en: "A **periodic** subscription sends data at a fixed interval (good for counters and CPU). An **on-change** subscription sends only when a value changes (good for interface state). IOS XE intervals are in **centiseconds**, so 1000 means 10 seconds.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "gRPC dial-out untuk CPU", en: "gRPC dial-out for CPU" },
                  code: [
                    "R1(config)# netconf-yang",
                    "R1(config)# telemetry ietf subscription 101",
                    "R1(config-mdt-subs)# encoding encode-kvgpb",
                    "R1(config-mdt-subs)# filter xpath /process-cpu-ios-xe-oper:cpu-usage/cpu-utilization/five-seconds",
                    "R1(config-mdt-subs)# stream yang-push",
                    "R1(config-mdt-subs)# update-policy periodic 1000",
                    "R1(config-mdt-subs)# source-address 10.255.0.1",
                    "R1(config-mdt-subs)# receiver ip address 10.10.1.70 57000 protocol grpc-tcp",
                  ].join('\n'),
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show dmvpn detail",
              note: {
                id: "Tetangga NBMA, state UP, dan atribut S (static) atau D (dynamic).",
                en: "NBMA neighbors, UP state, and attribute S (static) or D (dynamic).",
              },
            },
            {
              cmd: "show ip nhrp",
              note: {
                id: "Pemetaan IP tunnel ke NBMA beserta masa berlakunya.",
                en: "Tunnel-IP-to-NBMA mappings and their lifetime.",
              },
            },
            {
              cmd: "show policy-map multipoint Tunnel100",
              note: { id: "Kebijakan QoS yang diterapkan untuk setiap spoke.", en: "The QoS policy applied to each spoke." },
            },
            {
              cmd: "show authentication sessions interface Gi1/0/5 details",
              note: { id: "Metode, status, VLAN, dACL, dan SGT.", en: "Method, status, VLAN, dACL, and SGT." },
            },
            {
              cmd: "show telemetry ietf subscription 101 detail",
              note: {
                id: "State harus Valid; Invalid biasanya berarti XPath salah.",
                en: "The state must be Valid; Invalid usually means a wrong XPath.",
              },
            },
            {
              cmd: "show telemetry internal connection",
              note: { id: "Koneksi ke collector harus Active.", en: "The connection to the collector must be Active." },
            },
          ],
          takeaways: [
            {
              id: "DMVPN Phase 3: redirect di hub, shortcut di spoke, dan summarization boleh dipakai.",
              en: "DMVPN Phase 3: redirect on the hub, shortcut on spokes, and summarization is allowed.",
            },
            {
              id: "Jika kontrak WAN di bawah kecepatan port, pasang shaper induk agar antrean anak bekerja.",
              en: "When the WAN contract is below port speed, add a parent shaper so the child queues work.",
            },
            {
              id: "Terapkan 802.1X bertahap: monitor, low-impact, lalu closed.",
              en: "Roll out 802.1X in stages: monitor, low-impact, then closed.",
            },
            {
              id: "vManage memakai cookie dan token XSRF, Catalyst Center memakai X-Auth-Token.",
              en: "vManage uses a cookie and XSRF token, Catalyst Center uses X-Auth-Token.",
            },
            {
              id: "Dial-out tersimpan di konfigurasi perangkat; interval periodic dalam centisecond.",
              en: "Dial-out is stored in the device configuration; periodic intervals are in centiseconds.",
            },
          ],
          lab: {
            title: {
              id: "DMVPN Phase 3 dengan QoS per tunnel dan telemetry",
              en: "DMVPN Phase 3 with per-tunnel QoS and telemetry",
            },
            goal: {
              id: "HUB meringkas semua LAN menjadi 10.0.0.0/8 untuk spoke. Saat SPOKE1 menghubungi SPOKE2, NHRP membuat tunnel langsung di antara keduanya. HUB juga mengirim data CPU ke COLLECTOR lewat gRPC.",
              en: "HUB summarizes every LAN into 10.0.0.0/8 for the spokes. When SPOKE1 contacts SPOKE2, NHRP builds a direct tunnel between them. HUB also streams CPU data to the COLLECTOR over gRPC.",
            },
            topology: {
              height: 420,
              nodes: [
                {
                  name: "COLLECTOR",
                  type: "server",
                  x: 110,
                  y: 70,
                  notes: ["10.1.1.70"],
                },
                {
                  name: "HUB",
                  type: "router",
                  x: 400,
                  y: 70,
                  notes: ["LAN 10.1.1.0/24", "Tu100: 10.100.0.1"],
                },
                {
                  name: "INET",
                  type: "cloud",
                  x: 400,
                  y: 215,
                  notes: [],
                },
                {
                  name: "SPOKE1",
                  type: "router",
                  x: 140,
                  y: 340,
                  notes: ["LAN 10.11.1.0/24", "Tu100: 10.100.0.11"],
                },
                {
                  name: "SPOKE2",
                  type: "router",
                  x: 660,
                  y: 340,
                  notes: ["LAN 10.12.1.0/24", "Tu100: 10.100.0.12"],
                },
              ],
              links: [
                {
                  a: "COLLECTOR",
                  b: "HUB",
                  bPort: "Gi2",
                },
                {
                  a: "HUB",
                  b: "INET",
                  aPort: "Gi1",
                  net: "203.0.113.0/30",
                },
                {
                  a: "SPOKE1",
                  b: "INET",
                  aPort: "Gi1",
                  net: "198.51.100.0/30",
                },
                {
                  a: "INET",
                  b: "SPOKE2",
                  bPort: "Gi1",
                  net: "198.51.100.4/30",
                },
                {
                  a: "SPOKE1",
                  b: "SPOKE2",
                  net: "Phase 3 spoke-to-spoke",
                  kind: "tunnel",
                },
              ],
            },
            configs: [
              {
                device: "HUB",
                code: [
                  "hostname HUB",
                  "!",
                  "vrf definition INET",
                  " address-family ipv4",
                  " exit-address-family",
                  "!",
                  "crypto ikev2 keyring DMVPN-KR",
                  " peer ANY",
                  "  address 0.0.0.0 0.0.0.0",
                  "  pre-shared-key LabKey123",
                  "crypto ikev2 profile DMVPN-IKE",
                  " match fvrf INET",
                  " match identity remote address 0.0.0.0",
                  " authentication remote pre-share",
                  " authentication local pre-share",
                  " keyring local DMVPN-KR",
                  "crypto ipsec transform-set TS esp-gcm 256",
                  " mode transport",
                  "crypto ipsec profile DMVPN-PROF",
                  " set transform-set TS",
                  " set ikev2-profile DMVPN-IKE",
                  "!",
                  "interface GigabitEthernet1",
                  " description Internet (front-door VRF)",
                  " vrf forwarding INET",
                  " ip address 203.0.113.2 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet2",
                  " description LAN",
                  " ip address 10.1.1.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "ip route vrf INET 0.0.0.0 0.0.0.0 203.0.113.1",
                  "!",
                  "class-map match-any VOICE",
                  " match dscp ef",
                  "policy-map CHILD",
                  " class VOICE",
                  "  priority percent 20",
                  " class class-default",
                  "  fair-queue",
                  "policy-map SHAPE-100M",
                  " class class-default",
                  "  shape average 100000000",
                  "  service-policy CHILD",
                  "!",
                  "interface Tunnel100",
                  " ip address 10.100.0.1 255.255.255.0",
                  " ip mtu 1400",
                  " ip tcp adjust-mss 1360",
                  " ip nhrp network-id 100",
                  " ip nhrp map multicast dynamic",
                  " ip nhrp redirect",
                  " no ip split-horizon eigrp 100",
                  " ip summary-address eigrp 100 10.0.0.0 255.0.0.0",
                  " nhrp map group BRANCH-100M service-policy output SHAPE-100M",
                  " tunnel source GigabitEthernet1",
                  " tunnel mode gre multipoint",
                  " tunnel key 100",
                  " tunnel vrf INET",
                  " tunnel protection ipsec profile DMVPN-PROF",
                  "!",
                  "router eigrp 100",
                  " network 10.100.0.0 0.0.0.255",
                  " network 10.1.1.0 0.0.0.255",
                  " passive-interface GigabitEthernet2",
                  "!",
                  "netconf-yang",
                  "telemetry ietf subscription 101",
                  " encoding encode-kvgpb",
                  " filter xpath /process-cpu-ios-xe-oper:cpu-usage/cpu-utilization/five-seconds",
                  " stream yang-push",
                  " update-policy periodic 1000",
                  " source-address 10.1.1.1",
                  " receiver ip address 10.1.1.70 57000 protocol grpc-tcp",
                ].join('\n'),
              },
              {
                device: "SPOKE1",
                code: [
                  "hostname SPOKE1",
                  "!",
                  "vrf definition INET",
                  " address-family ipv4",
                  " exit-address-family",
                  "!",
                  "crypto ikev2 keyring DMVPN-KR",
                  " peer ANY",
                  "  address 0.0.0.0 0.0.0.0",
                  "  pre-shared-key LabKey123",
                  "crypto ikev2 profile DMVPN-IKE",
                  " match fvrf INET",
                  " match identity remote address 0.0.0.0",
                  " authentication remote pre-share",
                  " authentication local pre-share",
                  " keyring local DMVPN-KR",
                  "crypto ipsec transform-set TS esp-gcm 256",
                  " mode transport",
                  "crypto ipsec profile DMVPN-PROF",
                  " set transform-set TS",
                  " set ikev2-profile DMVPN-IKE",
                  "!",
                  "interface GigabitEthernet1",
                  " description Internet (front-door VRF)",
                  " vrf forwarding INET",
                  " ip address 198.51.100.2 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet2",
                  " description LAN",
                  " ip address 10.11.1.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "ip route vrf INET 0.0.0.0 0.0.0.0 198.51.100.1",
                  "!",
                  "interface Tunnel100",
                  " ip address 10.100.0.11 255.255.255.0",
                  " ip mtu 1400",
                  " ip tcp adjust-mss 1360",
                  " ip nhrp network-id 100",
                  " ip nhrp nhs 10.100.0.1 nbma 203.0.113.2 multicast",
                  " ip nhrp shortcut",
                  " nhrp group BRANCH-100M",
                  " tunnel source GigabitEthernet1",
                  " tunnel mode gre multipoint",
                  " tunnel key 100",
                  " tunnel vrf INET",
                  " tunnel protection ipsec profile DMVPN-PROF",
                  "!",
                  "router eigrp 100",
                  " network 10.100.0.0 0.0.0.255",
                  " network 10.11.1.0 0.0.0.255",
                  " passive-interface GigabitEthernet2",
                  " eigrp stub connected",
                ].join('\n'),
              },
              {
                device: "SPOKE2",
                code: [
                  "hostname SPOKE2",
                  "!",
                  "vrf definition INET",
                  " address-family ipv4",
                  " exit-address-family",
                  "!",
                  "crypto ikev2 keyring DMVPN-KR",
                  " peer ANY",
                  "  address 0.0.0.0 0.0.0.0",
                  "  pre-shared-key LabKey123",
                  "crypto ikev2 profile DMVPN-IKE",
                  " match fvrf INET",
                  " match identity remote address 0.0.0.0",
                  " authentication remote pre-share",
                  " authentication local pre-share",
                  " keyring local DMVPN-KR",
                  "crypto ipsec transform-set TS esp-gcm 256",
                  " mode transport",
                  "crypto ipsec profile DMVPN-PROF",
                  " set transform-set TS",
                  " set ikev2-profile DMVPN-IKE",
                  "!",
                  "interface GigabitEthernet1",
                  " description Internet (front-door VRF)",
                  " vrf forwarding INET",
                  " ip address 198.51.100.6 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet2",
                  " description LAN",
                  " ip address 10.12.1.1 255.255.255.0",
                  " no shutdown",
                  "!",
                  "ip route vrf INET 0.0.0.0 0.0.0.0 198.51.100.5",
                  "!",
                  "interface Tunnel100",
                  " ip address 10.100.0.12 255.255.255.0",
                  " ip mtu 1400",
                  " ip tcp adjust-mss 1360",
                  " ip nhrp network-id 100",
                  " ip nhrp nhs 10.100.0.1 nbma 203.0.113.2 multicast",
                  " ip nhrp shortcut",
                  " nhrp group BRANCH-100M",
                  " tunnel source GigabitEthernet1",
                  " tunnel mode gre multipoint",
                  " tunnel key 100",
                  " tunnel vrf INET",
                  " tunnel protection ipsec profile DMVPN-PROF",
                  "!",
                  "router eigrp 100",
                  " network 10.100.0.0 0.0.0.255",
                  " network 10.12.1.0 0.0.0.255",
                  " passive-interface GigabitEthernet2",
                  " eigrp stub connected",
                ].join('\n'),
              },
              {
                device: "INET",
                title: { id: "Router yang mewakili internet", en: "The router standing in for the internet" },
                code: [
                  "hostname INET",
                  "!",
                  "interface GigabitEthernet1",
                  " description To HUB",
                  " ip address 203.0.113.1 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet2",
                  " description To SPOKE1",
                  " ip address 198.51.100.1 255.255.255.252",
                  " no shutdown",
                  "interface GigabitEthernet3",
                  " description To SPOKE2",
                  " ip address 198.51.100.5 255.255.255.252",
                  " no shutdown",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show dmvpn` di HUB menampilkan dua spoke dengan state UP dan atribut D.",
                en: "`show dmvpn` on HUB shows two spokes in the UP state with attribute D.",
              },
              {
                id: "Dari SPOKE1, jalankan `traceroute 10.12.1.1 source GigabitEthernet2` dua kali. Hasil pertama lewat 10.100.0.1, hasil berikutnya langsung ke SPOKE2.",
                en: "From SPOKE1, run `traceroute 10.12.1.1 source GigabitEthernet2` twice. The first goes through 10.100.0.1, and the next goes straight to SPOKE2.",
              },
              {
                id: "`show policy-map multipoint Tunnel100` di HUB menampilkan shaper 100 Mbps untuk setiap spoke.",
                en: "`show policy-map multipoint Tunnel100` on HUB shows the 100 Mbps shaper for each spoke.",
              },
              {
                id: "`show telemetry ietf subscription 101 detail` harus menampilkan state Valid.",
                en: "`show telemetry ietf subscription 101 detail` should show the Valid state.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Protokol apa yang memetakan IP tunnel ke IP publik di DMVPN?",
                en: "Which protocol maps tunnel IPs to public IPs in DMVPN?",
              },
              options: [
                { id: "IKEv2", en: "IKEv2" },
                { id: "NHRP", en: "NHRP" },
                { id: "ARP", en: "ARP" },
                { id: "OMP", en: "OMP" },
              ],
              answer: 1,
              why: {
                id: "Spoke mendaftarkan IP publiknya ke hub lewat NHRP, dan memakainya untuk mencari alamat spoke lain.",
                en: "Spokes register their public IP with the hub through NHRP and use it to find other spokes.",
              },
            },
            {
              q: {
                id: "Perintah apa yang dipasang di hub untuk DMVPN Phase 3?",
                en: "Which command goes on the hub for DMVPN Phase 3?",
              },
              options: [
                { id: "ip nhrp shortcut", en: "ip nhrp shortcut" },
                { id: "tunnel destination dynamic", en: "tunnel destination dynamic" },
                { id: "ip nhrp redirect", en: "ip nhrp redirect" },
                { id: "no ip next-hop-self", en: "no ip next-hop-self" },
              ],
              answer: 2,
              why: {
                id: "Hub mengirim NHRP redirect untuk memberi tahu spoke bahwa ada jalur langsung. Shortcut dipasang di spoke.",
                en: "The hub sends an NHRP redirect to tell the spoke that a direct path exists. Shortcut goes on the spokes.",
              },
            },
            {
              q: {
                id: "Mengapa summarization di hub merusak tunnel spoke-to-spoke pada Phase 2?",
                en: "Why does hub summarization break spoke-to-spoke tunnels in Phase 2?",
              },
              options: [
                { id: "Next hop menjadi hub, bukan spoke tujuan", en: "The next hop becomes the hub, not the far spoke" },
                { id: "MTU tunnel menjadi terlalu kecil", en: "The tunnel MTU becomes too small" },
                { id: "NHRP menolak prefix yang diringkas", en: "NHRP rejects summarized prefixes" },
                { id: "IPsec tidak mendukung summary route", en: "IPsec does not support summary routes" },
              ],
              answer: 0,
              why: {
                id: "Phase 2 mengandalkan next hop asli untuk memicu resolusi NHRP. Phase 3 memakai redirect sehingga summary aman.",
                en: "Phase 2 relies on the original next hop to trigger NHRP resolution. Phase 3 uses redirect, so summaries are safe.",
              },
            },
            {
              q: {
                id: "Tetangga EIGRP terbentuk antara hub dan spoke, tetapi spoke tidak menerima rute spoke lain. Apa yang kurang di hub?",
                en: "EIGRP is up between hub and spokes, but spokes do not receive each other's routes. What is missing on the hub?",
              },
              options: [
                { id: "eigrp stub connected", en: "eigrp stub connected" },
                { id: "no ip split-horizon eigrp", en: "no ip split-horizon eigrp" },
                { id: "passive-interface Tunnel100", en: "passive-interface Tunnel100" },
                { id: "ip nhrp shortcut", en: "ip nhrp shortcut" },
              ],
              answer: 1,
              why: {
                id: "Split horizon mencegah hub mengirim rute kembali lewat interface yang sama, padahal semua spoke berada di satu tunnel mGRE.",
                en: "Split horizon stops the hub from sending routes back out the same interface, and all spokes share one mGRE tunnel.",
              },
            },
            {
              q: {
                id: "Apa manfaat front-door VRF dalam desain DMVPN?",
                en: "What is the benefit of a front-door VRF in a DMVPN design?",
              },
              options: [
                { id: "Mengaktifkan multicast di internet", en: "Enables multicast on the internet" },
                { id: "Mempercepat enkripsi IPsec", en: "Speeds up IPsec encryption" },
                { id: "Menghapus kebutuhan NHRP", en: "Removes the need for NHRP" },
                {
                  id: "Memisahkan default route internet dari default route tunnel",
                  en: "Separates the internet default route from the tunnel's",
                },
              ],
              answer: 3,
              why: {
                id: "Interface WAN berada di VRF sendiri dengan default route ke ISP, sementara tabel global memakai default route dari hub.",
                en: "The WAN interface sits in its own VRF with a default route to the ISP, while the global table uses the default from the hub.",
              },
            },
            {
              q: {
                id: "Port WAN 1 Gbps, kontrak 100 Mbps, dan suara putus-putus saat padat walaupun LLQ terpasang. Apa solusinya?",
                en: "The WAN port is 1 Gbps, the contract 100 Mbps, and voice breaks up under load despite an LLQ. What is the fix?",
              },
              options: [
                { id: "Naikkan priority percent menjadi 90", en: "Raise priority percent to 90" },
                { id: "Pasang policing 1 Gbps di inbound", en: "Add 1 Gbps policing inbound" },
                { id: "Tandai semua trafik sebagai EF", en: "Mark all traffic as EF" },
                {
                  id: "Shaper induk 100 Mbps dengan LLQ di policy anak",
                  en: "A 100 Mbps parent shaper with LLQ in a child policy",
                },
              ],
              answer: 3,
              why: {
                id: "LLQ hanya bekerja saat ada antrean. Shaping menciptakan titik padat di router sendiri sehingga prioritas berlaku.",
                en: "LLQ works only when there is a queue. Shaping creates the congestion point on your own router, so priority takes effect.",
              },
            },
            {
              q: {
                id: "Hub DMVPN 1 Gbps membanjiri spoke 20 Mbps. Fitur apa yang tepat?",
                en: "A 1 Gbps DMVPN hub overwhelms a 20 Mbps spoke. Which feature fits?",
              },
              options: [
                { id: "Per-tunnel QoS dengan NHRP group", en: "Per-tunnel QoS with NHRP groups" },
                { id: "Policing di setiap LAN spoke", en: "Policing on each spoke LAN" },
                { id: "qos pre-classify di spoke", en: "qos pre-classify on the spoke" },
                { id: "WRED di interface fisik hub", en: "WRED on the hub's physical interface" },
              ],
              answer: 0,
              why: {
                id: "Spoke mengirim nama grupnya lewat NHRP dan hub menerapkan shaper yang sesuai khusus untuk spoke itu.",
                en: "The spoke sends its group name through NHRP, and the hub applies the matching shaper for that spoke only.",
              },
            },
            {
              q: { id: "Kapan qos pre-classify diperlukan?", en: "When is qos pre-classify needed?" },
              options: [
                { id: "Saat trafik tidak melewati tunnel", en: "When traffic does not use a tunnel" },
                {
                  id: "Saat klasifikasi memakai IP atau port asli paket terenkripsi",
                  en: "When classifying encrypted packets by original IP or port",
                },
                { id: "Saat klasifikasi hanya memakai DSCP", en: "When classifying by DSCP only" },
                { id: "Saat shaping dipakai di inbound", en: "When shaping is used inbound" },
              ],
              answer: 1,
              why: {
                id: "DSCP sudah disalin otomatis ke header luar. Header IP dan port asli tidak terlihat setelah enkripsi tanpa pre-classify.",
                en: "DSCP is already copied to the outer header. The original IP and port are invisible after encryption without pre-classify.",
              },
            },
            {
              q: {
                id: "Printer tanpa supplicant harus mendapat akses di port 802.1X. Metode apa yang dipakai?",
                en: "A printer without a supplicant needs access on an 802.1X port. Which method is used?",
              },
              options: [
                { id: "WebAuth", en: "WebAuth" },
                { id: "PEAP", en: "PEAP" },
                { id: "MAB", en: "MAB" },
                { id: "EAP-TLS", en: "EAP-TLS" },
              ],
              answer: 2,
              why: {
                id: "MAB mengirim MAC sebagai identitas ke RADIUS. Karena MAC bisa dipalsukan, beri akses terbatas dan tambahkan profiling.",
                en: "MAB sends the MAC as identity to RADIUS. Because a MAC can be spoofed, grant limited access and add profiling.",
              },
            },
            {
              q: {
                id: "Mekanisme apa yang memungkinkan ISE mengubah VLAN sesi yang sudah aktif?",
                en: "Which mechanism lets ISE change the VLAN of a live session?",
              },
              options: [
                { id: "SNMP inform", en: "SNMP inform" },
                { id: "TACACS+ accounting", en: "TACACS+ accounting" },
                { id: "DHCP option 82", en: "DHCP option 82" },
                { id: "RADIUS CoA", en: "RADIUS CoA" },
              ],
              answer: 3,
              why: {
                id: "CoA adalah pesan dari server ke switch. Perintah aaa server radius dynamic-author harus ada agar switch menerimanya.",
                en: "CoA is a message from server to switch. The switch needs aaa server radius dynamic-author to accept it.",
              },
            },
            {
              q: {
                id: "Tahap awal penerapan 802.1X yang tidak mengganggu pengguna adalah?",
                en: "Which initial 802.1X deployment stage does not disrupt users?",
              },
              options: [
                { id: "Monitor mode", en: "Monitor mode" },
                { id: "Low-impact mode", en: "Low-impact mode" },
                { id: "Closed mode", en: "Closed mode" },
                { id: "Restricted VLAN mode", en: "Restricted VLAN mode" },
              ],
              answer: 0,
              why: {
                id: "Dengan authentication open, hasil autentikasi dicatat tetapi akses tetap diberikan. Ini membantu menemukan perangkat bermasalah lebih dulu.",
                en: "With authentication open, results are logged while access is still granted. This reveals problem devices first.",
              },
            },
            {
              q: {
                id: "Metode EAP mana yang memakai sertifikat di klien dan server?",
                en: "Which EAP method uses certificates on both the client and the server?",
              },
              options: [
                { id: "EAP-MD5", en: "EAP-MD5" },
                { id: "EAP-TLS", en: "EAP-TLS" },
                { id: "PEAP-MSCHAPv2", en: "PEAP-MSCHAPv2" },
                { id: "LEAP", en: "LEAP" },
              ],
              answer: 1,
              why: {
                id: "EAP-TLS melakukan autentikasi dua arah tanpa password. PEAP umumnya hanya membutuhkan sertifikat server.",
                en: "EAP-TLS performs mutual authentication without passwords. PEAP usually needs only a server certificate.",
              },
            },
            {
              q: {
                id: "Host mode mana yang cocok untuk satu IP phone dan satu PC di port yang sama?",
                en: "Which host mode suits one IP phone and one PC on the same port?",
              },
              options: [
                { id: "multi-domain", en: "multi-domain" },
                { id: "multi-auth", en: "multi-auth" },
                { id: "single-host", en: "single-host" },
                { id: "multi-host", en: "multi-host" },
              ],
              answer: 0,
              why: {
                id: "Multi-domain mengizinkan satu perangkat di voice VLAN dan satu di data VLAN, masing-masing diautentikasi. Multi-host hanya mengautentikasi perangkat pertama.",
                en: "Multi-domain allows one device in the voice VLAN and one in the data VLAN, each authenticated. Multi-host authenticates only the first device.",
              },
            },
            {
              q: {
                id: "Permintaan POST ke vManage API ditolak 403 walaupun login berhasil. Apa yang kemungkinan kurang?",
                en: "A POST to the vManage API returns 403 even though login succeeded. What is probably missing?",
              },
              options: [
                { id: "Header X-XSRF-TOKEN", en: "The X-XSRF-TOKEN header" },
                { id: "Header X-Auth-Token", en: "The X-Auth-Token header" },
                { id: "Parameter VPN 512", en: "The VPN 512 parameter" },
                { id: "Sertifikat klien", en: "A client certificate" },
              ],
              answer: 0,
              why: {
                id: "Permintaan yang mengubah data membutuhkan token XSRF dari /dataservice/client/token selain cookie sesi. X-Auth-Token milik Catalyst Center.",
                en: "Requests that change data need the XSRF token from /dataservice/client/token as well as the session cookie. X-Auth-Token belongs to Catalyst Center.",
              },
            },
            {
              q: {
                id: "Catalyst Center API mengembalikan taskId setelah POST. Apa langkah berikutnya?",
                en: "The Catalyst Center API returns a taskId after a POST. What is the next step?",
              },
              options: [
                { id: "Pakai taskId sebagai token login", en: "Use the taskId as a login token" },
                { id: "Kirim ulang POST dengan taskId itu", en: "Send the POST again with that taskId" },
                { id: "GET status task sampai selesai", en: "GET the task status until it finishes" },
                { id: "Hapus task agar perubahan disimpan", en: "Delete the task to save the change" },
              ],
              answer: 2,
              why: {
                id: "Operasi berjalan asinkron, dan balasan awal hanya berarti permintaan diterima. Hasil akhirnya ada di API task.",
                en: "The operation is asynchronous, and the first reply only means the request was accepted. The outcome is in the task API.",
              },
            },
            {
              q: {
                id: "Pada langganan telemetry IOS XE, update-policy periodic 6000 berarti apa?",
                en: "In an IOS XE telemetry subscription, what does update-policy periodic 6000 mean?",
              },
              options: [
                { id: "Setiap 6000 milidetik", en: "Every 6000 milliseconds" },
                { id: "Setiap 6000 detik", en: "Every 6000 seconds" },
                { id: "Setiap 6 detik", en: "Every 6 seconds" },
                { id: "Setiap 60 detik", en: "Every 60 seconds" },
              ],
              answer: 3,
              why: {
                id: "Satuannya centisecond (1/100 detik), jadi 6000 dibagi 100 sama dengan 60 detik.",
                en: "The unit is centiseconds (1/100 of a second), so 6000 divided by 100 is 60 seconds.",
              },
            },
            {
              q: {
                id: "Jenis langganan apa yang tepat untuk melaporkan perubahan status interface?",
                en: "Which subscription type is right for reporting interface state changes?",
              },
              options: [
                { id: "NetFlow sampled", en: "NetFlow sampled" },
                { id: "On-change", en: "On-change" },
                { id: "SNMP polling", en: "SNMP polling" },
                { id: "Periodic 100", en: "Periodic 100" },
              ],
              answer: 1,
              why: {
                id: "On-change mengirim data hanya saat nilai berubah, sehingga cepat dan hemat. Periodic cocok untuk counter yang selalu bergerak.",
                en: "On-change sends data only when the value changes, so it is fast and efficient. Periodic suits counters that always move.",
              },
            },
            {
              q: { id: "Apa ciri telemetry gRPC dial-out?", en: "What characterizes gRPC dial-out telemetry?" },
              options: [
                { id: "Perangkat mengirim data hanya lewat syslog", en: "The device sends data only through syslog" },
                {
                  id: "Collector memulai koneksi dan langganan hilang saat reload",
                  en: "The collector starts the connection and it is lost on reload",
                },
                {
                  id: "Perangkat memulai koneksi dan langganan tersimpan di konfigurasi",
                  en: "The device starts the connection and stores the subscription",
                },
                { id: "Collector melakukan polling OID setiap menit", en: "The collector polls OIDs every minute" },
              ],
              answer: 2,
              why: {
                id: "Dial-out (configured) bertahan setelah reload dan memudahkan firewall karena koneksi keluar dari perangkat.",
                en: "Dial-out (configured) survives a reload and is easier on firewalls because the connection leaves the device.",
              },
            },
            {
              q: {
                id: "State langganan telemetry menampilkan Invalid. Apa penyebab yang paling mungkin?",
                en: "A telemetry subscription shows the state Invalid. What is the most likely cause?",
              },
              options: [
                { id: "Interface manajemen half-duplex", en: "The management interface is half duplex" },
                { id: "Collector sedang mati", en: "The collector is down" },
                { id: "NTP belum sinkron", en: "NTP is not synchronized" },
                { id: "XPath atau parameter wajib salah", en: "A wrong XPath or missing required parameter" },
              ],
              answer: 3,
              why: {
                id: "Invalid menandakan konfigurasi tidak lengkap atau salah. Jika collector mati, state tetap Valid tetapi koneksinya tidak Active.",
                en: "Invalid means the configuration is incomplete or wrong. If the collector is down, the state stays Valid but the connection is not Active.",
              },
            },
            {
              q: {
                id: "Tunnel spoke-to-spoke gagal terbentuk, tetapi trafik lewat hub berjalan. Apa yang diperiksa lebih dulu?",
                en: "Spoke-to-spoke tunnels fail to form, but traffic through the hub works. What do you check first?",
              },
              options: [
                { id: "Jumlah VLAN di spoke", en: "The number of VLANs at the spokes" },
                { id: "Versi SNMP di hub", en: "The SNMP version on the hub" },
                {
                  id: "Jangkauan IPsec langsung antar IP publik spoke",
                  en: "Direct IPsec reachability between spoke public IPs",
                },
                { id: "Status HSRP di LAN hub", en: "HSRP status on the hub LAN" },
              ],
              answer: 2,
              why: {
                id: "Tunnel langsung membutuhkan UDP 500/4500 atau ESP antar spoke. Firewall ISP, NAT, atau peer IKE yang hanya mengizinkan hub sering menjadi penyebab.",
                en: "Direct tunnels need UDP 500/4500 or ESP between spokes. ISP firewalls, NAT, or an IKE peer definition limited to the hub are frequent causes.",
              },
            },
          ],
        },
        {
          id: "ccie-5",
          title: { id: "L2VPN: VPWS, VPLS, dan EVPN", en: "L2VPN: VPWS, VPLS, and EVPN" },
          summary: {
            id: "Menghubungkan lokasi di Layer 2 lewat jaringan MPLS atau IP: pseudowire, VPLS, EVPN-VXLAN, dan troubleshooting-nya.",
            en: "Connecting sites at Layer 2 across an MPLS or IP network: pseudowires, VPLS, EVPN-VXLAN, and how to troubleshoot them.",
          },
          sections: [
            {
              title: { id: "L2VPN dan L3VPN", en: "L2VPN and L3VPN" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**L2VPN** membawa frame Ethernet pelanggan melewati jaringan provider, sehingga dua lokasi terasa berada di switch atau kabel yang sama. Provider tidak ikut dalam routing pelanggan. Pada **L3VPN**, router PE bertukar rute dengan pelanggan dan menyimpannya di VRF.",
                    en: "**L2VPN** carries customer Ethernet frames across a provider network, so two sites feel like they share a switch or a cable. The provider takes no part in customer routing. In **L3VPN**, the PE router exchanges routes with the customer and keeps them in a VRF.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Memilih layanan VPN", en: "Choosing a VPN service" },
                  head: [
                    { id: "Layanan", en: "Service" },
                    { id: "Bentuk", en: "Shape" },
                    { id: "PE mempelajari", en: "The PE learns" },
                    { id: "Contoh pemakaian", en: "Example use" },
                  ],
                  rows: [
                    [
                      { id: "VPWS", en: "VPWS" },
                      { id: "Titik ke titik", en: "Point to point" },
                      { id: "Tidak ada MAC", en: "No MAC addresses" },
                      { id: "Pengganti leased line", en: "Leased line replacement" },
                    ],
                    [
                      { id: "VPLS", en: "VPLS" },
                      { id: "Banyak titik, seperti satu switch", en: "Multipoint, like one switch" },
                      { id: "MAC dari data plane", en: "MACs from the data plane" },
                      { id: "Satu LAN di beberapa kantor", en: "One LAN across offices" },
                    ],
                    [
                      { id: "EVPN", en: "EVPN" },
                      { id: "Banyak titik atau titik ke titik", en: "Multipoint or point to point" },
                      { id: "MAC dan IP lewat BGP", en: "MACs and IPs through BGP" },
                      { id: "Data center dan campus modern", en: "Modern data centers and campuses" },
                    ],
                    [
                      { id: "L3VPN", en: "L3VPN" },
                      { id: "Routing antar lokasi", en: "Routing between sites" },
                      { id: "Prefix IP", en: "IP prefixes" },
                      { id: "WAN dengan banyak cabang", en: "WAN with many branches" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Cakupan ujian: VPWS dan VPLS **tidak tercantum** di blueprint CCIE Enterprise Infrastructure v1.1, yang di bagian MPLS hanya meminta operasi MPLS dan L3VPN. Topik ini lebih banyak diuji di jalur Service Provider, tetapi sering dipakai di pekerjaan.",
                    en: "Exam scope: VPWS and VPLS are **not listed** on the CCIE Enterprise Infrastructure v1.1 blueprint, whose MPLS section asks only for MPLS operations and L3VPN. The Service Provider track tests them more, and they are common on the job.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "**AToM** (Any Transport over MPLS) memakai jaringan MPLS. **L2TPv3** memberi layanan yang sama lewat jaringan IP tanpa MPLS.",
                    en: "**AToM** (Any Transport over MPLS) uses an MPLS network. **L2TPv3** offers the same service over an IP network without MPLS.",
                  },
                },
              ],
            },
            {
              title: { id: "VPWS: pseudowire titik ke titik", en: "VPWS: a point-to-point pseudowire" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**Pseudowire (PW)** adalah kabel virtual antara dua PE. Port ke pelanggan disebut **attachment circuit (AC)**. Frame membawa dua label: **transport label** (luar) menuju loopback PE lawan, dan **VC label** (dalam) yang menunjuk AC tujuan.",
                    en: "A **pseudowire (PW)** is a virtual cable between two PEs. The customer-facing port is the **attachment circuit (AC)**. Frames carry two labels: the **transport label** (outer) toward the remote PE loopback, and the **VC label** (inner) that identifies the destination AC.",
                  },
                },
                {
                  type: "p",
                  text: {
                    id: "VC label dipertukarkan lewat **targeted LDP**, yaitu sesi LDP langsung antar loopback PE walaupun keduanya tidak bertetangga. Router P hanya melihat label luar.",
                    en: "VC labels are exchanged through **targeted LDP**, a direct LDP session between PE loopbacks even when the PEs are not adjacent. P routers only look at the outer label.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "VPWS untuk VLAN 10 di PE1", en: "VPWS for VLAN 10 on PE1" },
                  code: [
                    "PE1(config)# mpls ldp router-id Loopback0 force",
                    "PE1(config)# interface GigabitEthernet0/0/0",
                    "PE1(config-if)# mtu 1600",
                    "PE1(config-if)# mpls ip",
                    "!",
                    "PE1(config)# interface GigabitEthernet0/0/1",
                    "PE1(config-if)# no ip address",
                    "PE1(config-if)# service instance 10 ethernet",
                    "PE1(config-if-srv)# encapsulation dot1q 10",
                    "PE1(config-if-srv)# xconnect 10.255.0.2 100 encapsulation mpls",
                  ].join('\n'),
                },
                {
                  type: "table",
                  caption: { id: "Yang harus cocok di kedua PE", en: "What must match on both PEs" },
                  head: [
                    { id: "Parameter", en: "Parameter" },
                    { id: "Jika berbeda", en: "If it differs" },
                  ],
                  rows: [
                    [
                      { id: "VC ID (100)", en: "VC ID (100)" },
                      { id: "PW tetap down", en: "The PW stays down" },
                    ],
                    [
                      { id: "MTU attachment circuit", en: "Attachment circuit MTU" },
                      { id: "PW tetap down", en: "The PW stays down" },
                    ],
                    [
                      { id: "Tipe VC (Ethernet atau VLAN)", en: "VC type (Ethernet or VLAN)" },
                      { id: "PW tetap down", en: "The PW stays down" },
                    ],
                    [
                      { id: "Alamat peer = LDP router ID lawan", en: "Peer address = remote LDP router ID" },
                      { id: "Sesi targeted LDP tidak terbentuk", en: "The targeted LDP session does not form" },
                    ],
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "MTU jaringan inti harus lebih besar dari MTU pelanggan. Untuk IP 1500 byte: Ethernet 14 + tag 802.1Q 4 + control word 4 + dua label 8 = **30 byte tambahan**, sehingga dibutuhkan minimal 1530.",
                    en: "The core MTU must exceed the customer MTU. For a 1500-byte IP packet: Ethernet 14 + 802.1Q tag 4 + control word 4 + two labels 8 = **30 extra bytes**, so at least 1530 is needed.",
                  },
                },
              ],
            },
            {
              title: { id: "VPLS: satu LAN untuk banyak lokasi", en: "VPLS: one LAN for many sites" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**VPLS** membuat jaringan provider bertindak seperti satu switch. Setiap PE punya **VFI (virtual forwarding instance)** yang berisi pseudowire ke semua PE lain, dan mempelajari MAC dari frame yang masuk. Frame broadcast, multicast, dan unknown unicast (**BUM**) dikirim ke semua PE.",
                    en: "**VPLS** makes the provider network act like one switch. Each PE has a **VFI (virtual forwarding instance)** with pseudowires to all other PEs, and learns MACs from arriving frames. Broadcast, unknown unicast, and multicast (**BUM**) frames are sent to every PE.",
                  },
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "VPLS untuk VLAN 20 di PE1 (ISR/ASR)", en: "VPLS for VLAN 20 on PE1 (ISR/ASR)" },
                  code: [
                    "PE1(config)# l2 vfi CUST-B manual",
                    "PE1(config-vfi)# vpn id 200",
                    "PE1(config-vfi)# bridge-domain 200",
                    "PE1(config-vfi)# neighbor 10.255.0.2 encapsulation mpls",
                    "PE1(config-vfi)# neighbor 10.255.0.3 encapsulation mpls",
                    "!",
                    "PE1(config)# interface GigabitEthernet0/0/1",
                    "PE1(config-if)# service instance 20 ethernet",
                    "PE1(config-if-srv)# encapsulation dot1q 20",
                    "PE1(config-if-srv)# rewrite ingress tag pop 1 symmetric",
                    "PE1(config-if-srv)# bridge-domain 200",
                  ].join('\n'),
                },
                {
                  type: "list",
                  items: [
                    {
                      id: "**Split horizon**: frame yang datang dari satu pseudowire tidak dikirim ke pseudowire lain. Aturan ini mencegah loop tanpa STP di jaringan inti, tetapi mewajibkan **full mesh** antar PE.",
                      en: "**Split horizon**: a frame that arrives on one pseudowire is never sent to another pseudowire. This prevents loops without STP in the core, but it requires a **full mesh** between PEs.",
                    },
                    {
                      id: "**H-VPLS** mengurangi jumlah pseudowire dengan menghubungkan PE akses ke PE hub.",
                      en: "**H-VPLS** reduces the number of pseudowires by connecting access PEs to hub PEs.",
                    },
                    {
                      id: "**BGP autodiscovery** menemukan PE anggota secara otomatis, sehingga neighbor tidak ditulis satu per satu.",
                      en: "**BGP autodiscovery** finds member PEs automatically, so neighbors are not typed one by one.",
                    },
                  ],
                },
                {
                  type: "p",
                  text: {
                    id: "Di switch Catalyst 9500, VFI yang sama dipasang di SVI dengan `xconnect vfi NAMA`, bukan lewat service instance.",
                    en: "On Catalyst 9500 switches, the same VFI is attached to an SVI with `xconnect vfi NAME` instead of a service instance.",
                  },
                },
              ],
            },
            {
              title: { id: "EVPN: MAC dipelajari lewat BGP", en: "EVPN: MACs learned through BGP" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "**EVPN** memindahkan pembelajaran MAC dari data plane ke control plane. PE atau switch leaf mengiklankan MAC dan IP host lewat **MP-BGP** (address family `l2vpn evpn`). Flooding berkurang, host bisa berpindah lokasi, dan satu lokasi bisa terhubung ke dua PE yang **sama-sama aktif**. Data plane-nya bisa MPLS atau **VXLAN**.",
                    en: "**EVPN** moves MAC learning from the data plane to the control plane. The PE or leaf switch advertises host MACs and IPs through **MP-BGP** (address family `l2vpn evpn`). Flooding drops, hosts can move, and one site can connect to two PEs that are **both active**. The data plane can be MPLS or **VXLAN**.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Tipe rute EVPN", en: "EVPN route types" },
                  head: [
                    { id: "Tipe", en: "Type" },
                    { id: "Nama", en: "Name" },
                    { id: "Fungsi", en: "Purpose" },
                  ],
                  rows: [
                    [
                      { id: "1", en: "1" },
                      { id: "Ethernet Auto-Discovery", en: "Ethernet Auto-Discovery" },
                      { id: "Multihoming: konvergensi cepat dan aliasing", en: "Multihoming: fast convergence and aliasing" },
                    ],
                    [
                      { id: "2", en: "2" },
                      { id: "MAC/IP Advertisement", en: "MAC/IP Advertisement" },
                      { id: "Mengiklankan MAC dan IP host", en: "Advertises host MACs and IPs" },
                    ],
                    [
                      { id: "3", en: "3" },
                      { id: "Inclusive Multicast", en: "Inclusive Multicast" },
                      { id: "Mendaftarkan VTEP untuk trafik BUM", en: "Registers VTEPs for BUM traffic" },
                    ],
                    [
                      { id: "4", en: "4" },
                      { id: "Ethernet Segment", en: "Ethernet Segment" },
                      { id: "Memilih designated forwarder", en: "Elects the designated forwarder" },
                    ],
                    [
                      { id: "5", en: "5" },
                      { id: "IP Prefix", en: "IP Prefix" },
                      { id: "Mengiklankan prefix IP antar subnet", en: "Advertises IP prefixes between subnets" },
                    ],
                  ],
                },
                {
                  type: "code",
                  lang: "cli",
                  title: { id: "Leaf Catalyst 9000: VLAN 10 di atas EVPN-VXLAN", en: "Catalyst 9000 leaf: VLAN 10 over EVPN-VXLAN" },
                  code: [
                    "l2vpn evpn",
                    " replication-type ingress",
                    "!",
                    "l2vpn evpn instance 10 vlan-based",
                    " encapsulation vxlan",
                    "!",
                    "vlan configuration 10",
                    " member evpn-instance 10 vni 10010",
                    "!",
                    "interface nve1",
                    " no ip address",
                    " source-interface Loopback1",
                    " host-reachability protocol bgp",
                    " member vni 10010 ingress-replication",
                    "!",
                    "router bgp 65000",
                    " neighbor 10.255.0.10 remote-as 65000",
                    " neighbor 10.255.0.10 update-source Loopback0",
                    " address-family l2vpn evpn",
                    "  neighbor 10.255.0.10 activate",
                    "  neighbor 10.255.0.10 send-community both",
                  ].join('\n'),
                },
                {
                  type: "p",
                  text: {
                    id: "VXLAN menambah **50 byte** (54 byte jika tag 802.1Q ikut dibawa), jadi underlay sebaiknya memakai jumbo MTU. Dukungan perintah EVPN bergantung pada model dan versi IOS XE.",
                    en: "VXLAN adds **50 bytes** (54 if the 802.1Q tag is carried), so the underlay should use a jumbo MTU. EVPN command support depends on the model and IOS XE release.",
                  },
                },
              ],
            },
            {
              title: { id: "Troubleshooting L2VPN", en: "Troubleshooting L2VPN" },
              blocks: [
                {
                  type: "p",
                  text: {
                    id: "Periksa dari bawah ke atas: jangkauan loopback, LSP, sesi targeted LDP, status pseudowire, lalu MAC address.",
                    en: "Work from the bottom up: loopback reachability, the LSP, the targeted LDP session, pseudowire status, then MAC addresses.",
                  },
                },
                {
                  type: "table",
                  caption: { id: "Gejala dan penyebab", en: "Symptoms and causes" },
                  head: [
                    { id: "Gejala", en: "Symptom" },
                    { id: "Penyebab yang sering", en: "Common cause" },
                  ],
                  rows: [
                    [
                      { id: "VC down, LDP tidak terbentuk", en: "VC down, no LDP session" },
                      {
                        id: "Loopback tidak terjangkau atau LDP router ID salah",
                        en: "Loopback unreachable or wrong LDP router ID",
                      },
                    ],
                    [
                      { id: "VC down, LDP naik", en: "VC down, LDP up" },
                      { id: "VC ID, MTU, atau tipe VC berbeda", en: "VC ID, MTU, or VC type mismatch" },
                    ],
                    [
                      { id: "VC up, ping gagal", en: "VC up, ping fails" },
                      { id: "Tag VLAN tidak cocok atau LSP putus", en: "VLAN tag mismatch or a broken LSP" },
                    ],
                    [
                      { id: "Ping kecil berhasil, paket besar hilang", en: "Small pings work, large packets drop" },
                      { id: "MTU jaringan inti kurang besar", en: "The core MTU is too small" },
                    ],
                    [
                      { id: "Satu lokasi VPLS tidak terjangkau dari satu PE", en: "One VPLS site unreachable from one PE" },
                      { id: "Pseudowire full mesh tidak lengkap", en: "The pseudowire full mesh is incomplete" },
                    ],
                  ],
                },
              ],
            },
          ],
          verify: [
            {
              cmd: "show mpls l2transport vc 100 detail",
              note: {
                id: "Status VC, label lokal dan remote, MTU, dan jumlah paket.",
                en: "VC status, local and remote labels, MTU, and packet counts.",
              },
            },
            {
              cmd: "show mpls ldp neighbor",
              note: {
                id: "Sesi LDP. Neighbor targeted tampil dengan sumber \"Targeted Hello\".",
                en: "LDP sessions. Targeted neighbors show a \"Targeted Hello\" source.",
              },
            },
            {
              cmd: "ping mpls pseudowire 10.255.0.2 100",
              note: {
                id: "Menguji pseudowire dari PE ke PE tanpa bantuan CE.",
                en: "Tests the pseudowire from PE to PE without the CE.",
              },
            },
            {
              cmd: "show vfi",
              note: {
                id: "Anggota VFI, VPN ID, dan status setiap pseudowire VPLS.",
                en: "VFI members, VPN ID, and the status of each VPLS pseudowire.",
              },
            },
            {
              cmd: "show bridge-domain 200",
              note: {
                id: "Port, pseudowire, dan MAC yang dipelajari di bridge domain.",
                en: "Ports, pseudowires, and MACs learned in the bridge domain.",
              },
            },
            {
              cmd: "show bgp l2vpn evpn",
              note: {
                id: "Rute EVPN. Angka di awal, seperti [2], adalah tipe rutenya.",
                en: "EVPN routes. The leading number, such as [2], is the route type.",
              },
            },
            {
              cmd: "show l2vpn evpn mac ip",
              note: {
                id: "MAC dan IP host, baik lokal maupun dari leaf lain.",
                en: "Host MACs and IPs, both local and from other leaves.",
              },
            },
            {
              cmd: "show nve peers",
              note: { id: "VTEP lawan dan VNI yang dipakai bersama.", en: "Remote VTEPs and the VNIs shared with them." },
            },
          ],
          takeaways: [
            {
              id: "VPWS seperti kabel, VPLS seperti switch, L3VPN seperti router.",
              en: "VPWS is like a cable, VPLS like a switch, and L3VPN like a router.",
            },
            {
              id: "Pseudowire butuh VC ID, MTU, dan tipe VC yang sama di kedua PE.",
              en: "A pseudowire needs the same VC ID, MTU, and VC type on both PEs.",
            },
            {
              id: "VPLS memakai split horizon dan full mesh, bukan STP, untuk mencegah loop di inti.",
              en: "VPLS uses split horizon and a full mesh, not STP, to prevent loops in the core.",
            },
            {
              id: "EVPN mempelajari MAC lewat BGP, sehingga flooding berkurang dan multihoming aktif-aktif bisa dipakai.",
              en: "EVPN learns MACs through BGP, which cuts flooding and allows active-active multihoming.",
            },
            {
              id: "Hitung overhead sebelum menentukan MTU: sekitar 30 byte untuk pseudowire dan 50 byte untuk VXLAN.",
              en: "Work out overhead before setting the MTU: about 30 bytes for a pseudowire and 50 for VXLAN.",
            },
          ],
          lab: {
            title: { id: "VPWS dan VPLS di atas MPLS", en: "VPWS and VPLS over MPLS" },
            goal: {
              id: "VLAN 10 menghubungkan CE1 dan CE2 lewat satu pseudowire (VPWS, VC 100). VLAN 20 menghubungkan ketiga CE dalam satu LAN 172.16.20.0/24 (VPLS, VPN ID 200). Router P hanya menukar label dan tidak tahu apa pun tentang pelanggan.",
              en: "VLAN 10 joins CE1 and CE2 through one pseudowire (VPWS, VC 100). VLAN 20 joins all three CEs in one LAN, 172.16.20.0/24 (VPLS, VPN ID 200). The P router only swaps labels and knows nothing about the customers.",
            },
            topology: {
              height: 430,
              nodes: [
                {
                  name: "CE1",
                  type: "router",
                  x: 95,
                  y: 75,
                  notes: ["VLAN 10 + 20"],
                },
                {
                  name: "PE1",
                  type: "router",
                  x: 285,
                  y: 75,
                  notes: ["10.255.0.1"],
                },
                {
                  name: "PE2",
                  type: "router",
                  x: 515,
                  y: 75,
                  notes: ["10.255.0.2"],
                },
                {
                  name: "CE2",
                  type: "router",
                  x: 705,
                  y: 75,
                  notes: ["VLAN 10 + 20"],
                },
                {
                  name: "P",
                  type: "router",
                  x: 400,
                  y: 215,
                  notes: ["10.255.0.10"],
                },
                {
                  name: "PE3",
                  type: "router",
                  x: 400,
                  y: 365,
                  notes: ["10.255.0.3"],
                },
                {
                  name: "CE3",
                  type: "router",
                  x: 620,
                  y: 365,
                  notes: ["VLAN 20"],
                },
              ],
              links: [
                {
                  a: "CE1",
                  b: "PE1",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/1",
                },
                {
                  a: "PE2",
                  b: "CE2",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                },
                {
                  a: "PE1",
                  b: "P",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/0",
                  net: "10.0.1.0/30",
                },
                {
                  a: "PE2",
                  b: "P",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/1",
                  net: "10.0.2.0/30",
                },
                {
                  a: "PE3",
                  b: "P",
                  aPort: "Gi0/0/0",
                  bPort: "Gi0/0/2",
                  net: "10.0.3.0/30",
                },
                {
                  a: "PE3",
                  b: "CE3",
                  aPort: "Gi0/0/1",
                  bPort: "Gi0/0/0",
                },
                {
                  a: "PE1",
                  b: "PE2",
                  net: "VC 100 (VPWS)",
                  kind: "tunnel",
                },
              ],
              zones: [
                {
                  x: 215,
                  y: 8,
                  w: 370,
                  h: 412,
                  label: { id: "MPLS: OSPF + LDP, VPLS 200", en: "MPLS: OSPF + LDP, VPLS 200" },
                },
              ],
            },
            configs: [
              {
                device: "PE1",
                code: [
                  "hostname PE1",
                  "!",
                  "mpls label protocol ldp",
                  "mpls ldp router-id Loopback0 force",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.0.1 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To P",
                  " mtu 1600",
                  " ip address 10.0.1.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " mpls ip",
                  " no shutdown",
                  "!",
                  "l2 vfi CUST-B manual",
                  " vpn id 200",
                  " bridge-domain 200",
                  " neighbor 10.255.0.2 encapsulation mpls",
                  " neighbor 10.255.0.3 encapsulation mpls",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To CE1",
                  " no ip address",
                  " no shutdown",
                  " service instance 10 ethernet",
                  "  description VPWS CUST-A",
                  "  encapsulation dot1q 10",
                  "  xconnect 10.255.0.2 100 encapsulation mpls",
                  " !",
                  " service instance 20 ethernet",
                  "  description VPLS CUST-B",
                  "  encapsulation dot1q 20",
                  "  rewrite ingress tag pop 1 symmetric",
                  "  bridge-domain 200",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.1",
                  " network 10.0.0.0 0.255.255.255 area 0",
                ].join('\n'),
              },
              {
                device: "PE2",
                code: [
                  "hostname PE2",
                  "!",
                  "mpls label protocol ldp",
                  "mpls ldp router-id Loopback0 force",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.0.2 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To P",
                  " mtu 1600",
                  " ip address 10.0.2.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " mpls ip",
                  " no shutdown",
                  "!",
                  "l2 vfi CUST-B manual",
                  " vpn id 200",
                  " bridge-domain 200",
                  " neighbor 10.255.0.1 encapsulation mpls",
                  " neighbor 10.255.0.3 encapsulation mpls",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To CE2",
                  " no ip address",
                  " no shutdown",
                  " service instance 10 ethernet",
                  "  description VPWS CUST-A",
                  "  encapsulation dot1q 10",
                  "  xconnect 10.255.0.1 100 encapsulation mpls",
                  " !",
                  " service instance 20 ethernet",
                  "  description VPLS CUST-B",
                  "  encapsulation dot1q 20",
                  "  rewrite ingress tag pop 1 symmetric",
                  "  bridge-domain 200",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.2",
                  " network 10.0.0.0 0.255.255.255 area 0",
                ].join('\n'),
              },
              {
                device: "PE3",
                code: [
                  "hostname PE3",
                  "!",
                  "mpls label protocol ldp",
                  "mpls ldp router-id Loopback0 force",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.0.3 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To P",
                  " mtu 1600",
                  " ip address 10.0.3.1 255.255.255.252",
                  " ip ospf network point-to-point",
                  " mpls ip",
                  " no shutdown",
                  "!",
                  "l2 vfi CUST-B manual",
                  " vpn id 200",
                  " bridge-domain 200",
                  " neighbor 10.255.0.1 encapsulation mpls",
                  " neighbor 10.255.0.2 encapsulation mpls",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To CE3",
                  " no ip address",
                  " no shutdown",
                  " service instance 20 ethernet",
                  "  description VPLS CUST-B",
                  "  encapsulation dot1q 20",
                  "  rewrite ingress tag pop 1 symmetric",
                  "  bridge-domain 200",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.3",
                  " network 10.0.0.0 0.255.255.255 area 0",
                ].join('\n'),
              },
              {
                device: "P",
                code: [
                  "hostname P",
                  "!",
                  "mpls label protocol ldp",
                  "mpls ldp router-id Loopback0 force",
                  "!",
                  "interface Loopback0",
                  " ip address 10.255.0.10 255.255.255.255",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To PE1",
                  " mtu 1600",
                  " ip address 10.0.1.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " mpls ip",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/1",
                  " description To PE2",
                  " mtu 1600",
                  " ip address 10.0.2.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " mpls ip",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/2",
                  " description To PE3",
                  " mtu 1600",
                  " ip address 10.0.3.2 255.255.255.252",
                  " ip ospf network point-to-point",
                  " mpls ip",
                  " no shutdown",
                  "!",
                  "router ospf 1",
                  " router-id 10.255.0.10",
                  " network 10.0.0.0 0.255.255.255 area 0",
                ].join('\n'),
              },
              {
                device: "CE1",
                code: [
                  "hostname CE1",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To PE1",
                  " no ip address",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/0.10",
                  " description VPWS",
                  " encapsulation dot1Q 10",
                  " ip address 172.16.10.1 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0.20",
                  " description VPLS",
                  " encapsulation dot1Q 20",
                  " ip address 172.16.20.1 255.255.255.0",
                ].join('\n'),
              },
              {
                device: "CE2",
                code: [
                  "hostname CE2",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To PE2",
                  " no ip address",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/0.10",
                  " description VPWS",
                  " encapsulation dot1Q 10",
                  " ip address 172.16.10.2 255.255.255.0",
                  "!",
                  "interface GigabitEthernet0/0/0.20",
                  " description VPLS",
                  " encapsulation dot1Q 20",
                  " ip address 172.16.20.2 255.255.255.0",
                ].join('\n'),
              },
              {
                device: "CE3",
                code: [
                  "hostname CE3",
                  "!",
                  "interface GigabitEthernet0/0/0",
                  " description To PE3",
                  " no ip address",
                  " no shutdown",
                  "!",
                  "interface GigabitEthernet0/0/0.20",
                  " description VPLS",
                  " encapsulation dot1Q 20",
                  " ip address 172.16.20.3 255.255.255.0",
                ].join('\n'),
              },
            ],
            tests: [
              {
                id: "`show mpls l2transport vc 100` di PE1 menampilkan status UP ke 10.255.0.2.",
                en: "`show mpls l2transport vc 100` on PE1 shows status UP toward 10.255.0.2.",
              },
              {
                id: "Dari CE1, ping 172.16.10.2 (VPWS), lalu 172.16.20.2 dan 172.16.20.3 (VPLS).",
                en: "From CE1, ping 172.16.10.2 (VPWS), then 172.16.20.2 and 172.16.20.3 (VPLS).",
              },
              {
                id: "`show bridge-domain 200` di PE1 menampilkan MAC CE1 di service instance dan MAC CE2 serta CE3 di pseudowire.",
                en: "`show bridge-domain 200` on PE1 shows CE1's MAC on the service instance and the CE2 and CE3 MACs on pseudowires.",
              },
              {
                id: "Ganti VC ID di PE2 menjadi 101. VC 100 turun, tetapi VPLS di VLAN 20 tetap berjalan.",
                en: "Change the VC ID on PE2 to 101. VC 100 goes down, but the VPLS on VLAN 20 keeps working.",
              },
              {
                id: "Hapus neighbor 10.255.0.3 dari VFI di PE1. CE1 tidak bisa menjangkau CE3, sedangkan CE2 masih bisa. Ini akibat split horizon.",
                en: "Remove neighbor 10.255.0.3 from the VFI on PE1. CE1 cannot reach CE3, while CE2 still can. Split horizon causes this.",
              },
            ],
          },
          quiz: [
            {
              q: {
                id: "Pelanggan ingin dua kantornya terhubung seperti satu kabel Ethernet dan mengatur routing sendiri. Layanan mana yang paling tepat?",
                en: "A customer wants two offices connected like one Ethernet cable and will run its own routing. Which service fits best?",
              },
              options: [
                { id: "L3VPN", en: "L3VPN" },
                { id: "VPLS dengan 10 PE", en: "VPLS with 10 PEs" },
                { id: "DMVPN Phase 3", en: "DMVPN Phase 3" },
                { id: "VPWS", en: "VPWS" },
              ],
              answer: 3,
              why: {
                id: "VPWS memberi hubungan Layer 2 titik ke titik. Provider tidak mempelajari MAC atau rute pelanggan.",
                en: "VPWS gives a point-to-point Layer 2 link. The provider learns neither the customer's MACs nor its routes.",
              },
            },
            {
              q: {
                id: "Apa perbedaan utama L2VPN dan L3VPN dari sisi pelanggan?",
                en: "What is the main difference between L2VPN and L3VPN for the customer?",
              },
              options: [
                {
                  id: "Pada L2VPN, PE tidak ikut dalam routing pelanggan",
                  en: "In L2VPN, the PE takes no part in customer routing",
                },
                { id: "Pada L3VPN, lokasi harus memakai subnet yang sama", en: "In L3VPN, sites must share one subnet" },
                { id: "Pada L3VPN, provider tidak memakai label", en: "In L3VPN, the provider uses no labels" },
                {
                  id: "Pada L2VPN, semua trafik otomatis terenkripsi",
                  en: "In L2VPN, all traffic is encrypted automatically",
                },
              ],
              answer: 0,
              why: {
                id: "CE bertetangga routing langsung dengan CE lain lewat L2VPN. Pada L3VPN, CE bertetangga dengan PE. Keduanya tidak mengenkripsi trafik.",
                en: "Over L2VPN, CEs are routing neighbors of each other. In L3VPN, a CE peers with the PE. Neither one encrypts traffic.",
              },
            },
            {
              q: {
                id: "Pada pseudowire Ethernet over MPLS, apa fungsi VC label?",
                en: "In an Ethernet over MPLS pseudowire, what does the VC label do?",
              },
              options: [
                { id: "Menentukan umur MAC address", en: "Sets the MAC address aging time" },
                { id: "Menunjuk attachment circuit di PE tujuan", en: "Identifies the attachment circuit at the egress PE" },
                { id: "Menunjuk router P berikutnya di jalur inti", en: "Identifies the next P router on the core path" },
                { id: "Menyimpan VLAN ID pelanggan", en: "Stores the customer VLAN ID" },
              ],
              answer: 1,
              why: {
                id: "VC label adalah label dalam. Router P hanya menukar label luar, dan PE tujuan memakai label dalam untuk memilih port.",
                en: "The VC label is the inner label. P routers swap only the outer label, and the egress PE uses the inner one to pick the port.",
              },
            },
            {
              q: {
                id: "Protokol apa yang menukar VC label antar PE pada konfigurasi `xconnect ... encapsulation mpls`?",
                en: "Which protocol exchanges VC labels between PEs with `xconnect ... encapsulation mpls`?",
              },
              options: [
                { id: "IGMP", en: "IGMP" },
                { id: "RSVP-TE", en: "RSVP-TE" },
                { id: "OSPF opaque LSA", en: "OSPF opaque LSA" },
                { id: "Targeted LDP", en: "Targeted LDP" },
              ],
              answer: 3,
              why: {
                id: "PE yang tidak bertetangga membentuk sesi LDP langsung antar loopback. Sesi ini terpisah dari LDP biasa di setiap link.",
                en: "PEs that are not adjacent form a direct LDP session between loopbacks. It is separate from ordinary link LDP.",
              },
            },
            {
              q: {
                id: "Sesi LDP antar PE sudah naik, tetapi VC 100 down. PE1 memakai MTU 1500 dan PE2 memakai MTU 9000 di attachment circuit. Apa perbaikannya?",
                en: "The LDP session between PEs is up, but VC 100 is down. PE1 uses MTU 1500 and PE2 uses 9000 on the attachment circuits. What is the fix?",
              },
              options: [
                { id: "Ganti VC ID di PE1 saja", en: "Change the VC ID on PE1 only" },
                { id: "Samakan MTU attachment circuit di kedua PE", en: "Set the same attachment circuit MTU on both PEs" },
                { id: "Aktifkan STP di router P", en: "Enable STP on the P routers" },
                { id: "Tambahkan full mesh iBGP", en: "Add an iBGP full mesh" },
              ],
              answer: 1,
              why: {
                id: "MTU dikirim dalam sinyal LDP dan harus sama. Mengubah VC ID di satu sisi justru menambah ketidakcocokan.",
                en: "The MTU is signaled in LDP and must match. Changing the VC ID on one side only adds another mismatch.",
              },
            },
            {
              q: {
                id: "Bagaimana VPLS mencegah loop di jaringan inti tanpa STP?",
                en: "How does VPLS prevent loops in the core without STP?",
              },
              options: [
                { id: "Hanya satu PE yang boleh mengirim frame", en: "Only one PE may send frames" },
                {
                  id: "Router P memilih satu link cadangan lalu memblokirnya",
                  en: "P routers pick one backup link and block it",
                },
                { id: "TTL Ethernet dikurangi di setiap PE", en: "The Ethernet TTL drops at every PE" },
                {
                  id: "Frame dari satu pseudowire tidak dikirim ke pseudowire lain",
                  en: "Frames from one pseudowire are not sent to another",
                },
              ],
              answer: 3,
              why: {
                id: "Aturan split horizon ini aman karena setiap PE punya pseudowire langsung ke semua PE lain. Header Ethernet tidak punya TTL.",
                en: "This split horizon rule is safe because every PE has a direct pseudowire to all others. The Ethernet header has no TTL.",
              },
            },
            {
              q: {
                id: "Berapa pseudowire yang dibutuhkan VPLS full mesh dengan 6 PE?",
                en: "How many pseudowires does a full-mesh VPLS with 6 PEs need?",
              },
              options: [
                { id: "15", en: "15" },
                { id: "30", en: "30" },
                { id: "6", en: "6" },
                { id: "12", en: "12" },
              ],
              answer: 0,
              why: {
                id: "Rumusnya n(n-1)/2, jadi 6 x 5 / 2 = 15. Setiap PE punya 5 pseudowire.",
                en: "The formula is n(n-1)/2, so 6 x 5 / 2 = 15. Each PE has 5 pseudowires.",
              },
            },
            {
              q: {
                id: "VPLS punya tiga PE. Lokasi A di PE1 bisa menjangkau B di PE2, dan B bisa menjangkau C di PE3, tetapi A tidak bisa menjangkau C. Apa penyebabnya?",
                en: "A VPLS has three PEs. Site A on PE1 reaches B on PE2, and B reaches C on PE3, but A cannot reach C. What is the cause?",
              },
              options: [
                { id: "PE2 belum mengaktifkan IP routing", en: "IP routing is not enabled on PE2" },
                { id: "MAC address A sama dengan PE2", en: "Site A has the same MAC as PE2" },
                {
                  id: "Pseudowire antara PE1 dan PE3 tidak ada atau down",
                  en: "The pseudowire between PE1 and PE3 is missing or down",
                },
                { id: "Lokasi C memakai VLAN native", en: "Site C uses the native VLAN" },
              ],
              answer: 2,
              why: {
                id: "PE2 tidak boleh meneruskan frame dari PE1 ke PE3 karena split horizon. Itu sebabnya full mesh wajib.",
                en: "Split horizon stops PE2 from relaying frames from PE1 to PE3. That is why the full mesh is required.",
              },
            },
            {
              q: {
                id: "Bagaimana PE dalam VPLS klasik mempelajari MAC address dari lokasi lain?",
                en: "How does a PE in classic VPLS learn MAC addresses from other sites?",
              },
              options: [
                { id: "Dari tabel ARP di router P", en: "From the ARP table on P routers" },
                {
                  id: "Dari source MAC pada frame yang tiba lewat pseudowire",
                  en: "From the source MAC of frames arriving on the pseudowire",
                },
                { id: "Dari database OSPF", en: "From the OSPF database" },
                { id: "Dari rute BGP tipe 2", en: "From BGP type 2 routes" },
              ],
              answer: 1,
              why: {
                id: "VPLS bekerja seperti switch biasa: belajar dari data plane dan melakukan flooding untuk tujuan yang belum dikenal.",
                en: "VPLS works like a normal switch: it learns from the data plane and floods unknown destinations.",
              },
            },
            {
              q: { id: "Apa keuntungan utama EVPN dibandingkan VPLS?", en: "What is the main advantage of EVPN over VPLS?" },
              options: [
                {
                  id: "Router PE tidak lagi membutuhkan loopback atau IGP di jaringan inti",
                  en: "PEs no longer need loopbacks or an IGP in the core",
                },
                { id: "Trafik selalu terenkripsi", en: "Traffic is always encrypted" },
                {
                  id: "MAC diiklankan lewat BGP sehingga flooding berkurang",
                  en: "MACs are advertised in BGP, so flooding is reduced",
                },
                { id: "Jumlah VLAN tidak terbatas di setiap port", en: "The number of VLANs per port is unlimited" },
              ],
              answer: 2,
              why: {
                id: "Control plane BGP juga memungkinkan multihoming aktif-aktif dan perpindahan host yang cepat.",
                en: "The BGP control plane also allows active-active multihoming and fast host moves.",
              },
            },
            {
              q: {
                id: "Tipe rute EVPN mana yang mengiklankan MAC dan IP sebuah host?",
                en: "Which EVPN route type advertises a host's MAC and IP?",
              },
              options: [
                { id: "Tipe 5", en: "Type 5" },
                { id: "Tipe 2", en: "Type 2" },
                { id: "Tipe 3", en: "Type 3" },
                { id: "Tipe 1", en: "Type 1" },
              ],
              answer: 1,
              why: {
                id: "Tipe 3 mendaftarkan VTEP untuk trafik BUM, dan tipe 5 membawa prefix IP.",
                en: "Type 3 registers VTEPs for BUM traffic, and type 5 carries IP prefixes.",
              },
            },
            {
              q: {
                id: "Leaf1 dan Leaf2 saling menerima rute EVPN tipe 2, tetapi ARP broadcast antar host tidak sampai. Rute mana yang diperiksa?",
                en: "Leaf1 and Leaf2 receive each other's EVPN type 2 routes, but ARP broadcasts between hosts do not arrive. Which route do you check?",
              },
              options: [
                { id: "Tipe 3, karena dipakai untuk trafik BUM", en: "Type 3, because it is used for BUM traffic" },
                { id: "Tipe 5, karena membawa prefix host", en: "Type 5, because it carries host prefixes" },
                { id: "Tipe 1, karena membawa VLAN ID", en: "Type 1, because it carries VLAN IDs" },
                { id: "Tipe 4, karena menyimpan entri ARP", en: "Type 4, because it stores ARP entries" },
              ],
              answer: 0,
              why: {
                id: "Pada ingress replication, rute tipe 3 memberi tahu leaf ke VTEP mana salinan frame broadcast harus dikirim.",
                en: "With ingress replication, type 3 routes tell a leaf which VTEPs must receive copies of broadcast frames.",
              },
            },
            {
              q: {
                id: "Host dengan IP 1500 byte dan tag 802.1Q melewati pseudowire dengan control word dan dua label. Berapa MTU minimal di jaringan inti?",
                en: "A host sends a 1500-byte IP packet with an 802.1Q tag over a pseudowire with a control word and two labels. What is the minimum core MTU?",
              },
              options: [
                { id: "1518", en: "1518" },
                { id: "1508", en: "1508" },
                { id: "1500", en: "1500" },
                { id: "1530", en: "1530" },
              ],
              answer: 3,
              why: {
                id: "Tambahannya Ethernet 14, tag 4, control word 4, dan label 8 byte. Jika kurang, paket kecil lewat tetapi paket besar hilang.",
                en: "The additions are Ethernet 14, tag 4, control word 4, and labels 8 bytes. If it is lower, small packets pass but large ones are lost.",
              },
            },
            {
              q: {
                id: "Berapa byte overhead VXLAN di atas IPv4 untuk frame tanpa tag?",
                en: "How many bytes of overhead does VXLAN over IPv4 add to an untagged frame?",
              },
              options: [
                { id: "50", en: "50" },
                { id: "8", en: "8" },
                { id: "100", en: "100" },
                { id: "24", en: "24" },
              ],
              answer: 0,
              why: {
                id: "Header VXLAN 8, UDP 8, IP 20, dan Ethernet 14 byte.",
                en: "The VXLAN header is 8 bytes, UDP 8, IP 20, and Ethernet 14.",
              },
            },
            {
              q: {
                id: "Apa tujuan `rewrite ingress tag pop 1 symmetric` pada service instance?",
                en: "What does `rewrite ingress tag pop 1 symmetric` do on a service instance?",
              },
              options: [
                { id: "Menghapus MAC address yang tidak dipakai", en: "Deletes unused MAC addresses" },
                { id: "Membuang label MPLS terluar", en: "Removes the outer MPLS label" },
                { id: "Mengubah VLAN 1 menjadi native VLAN", en: "Makes VLAN 1 the native VLAN" },
                {
                  id: "Membuang tag saat masuk dan memasangnya lagi saat keluar",
                  en: "Removes the tag on entry and adds it back on exit",
                },
              ],
              answer: 3,
              why: {
                id: "Dengan begitu bridge domain menyimpan frame tanpa tag, dan setiap lokasi bisa memakai nomor VLAN yang berbeda.",
                en: "The bridge domain then holds untagged frames, and each site can use a different VLAN number.",
              },
            },
            {
              q: {
                id: "CE1 dan CE2 terhubung lewat VPWS. Dengan siapa CE1 membentuk adjacency OSPF?",
                en: "CE1 and CE2 are connected through VPWS. With which router does CE1 form an OSPF adjacency?",
              },
              options: [
                { id: "Semua router PE", en: "All PE routers" },
                { id: "PE1", en: "PE1" },
                { id: "CE2", en: "CE2" },
                { id: "Router P terdekat", en: "The nearest P router" },
              ],
              answer: 2,
              why: {
                id: "Pseudowire meneruskan frame apa adanya, termasuk hello OSPF, sehingga CE melihat CE lain sebagai tetangga langsung.",
                en: "The pseudowire passes frames unchanged, including OSPF hellos, so each CE sees the other as a direct neighbor.",
              },
            },
            {
              q: {
                id: "Jaringan inti hanya mendukung IP tanpa MPLS. Teknologi mana yang tetap bisa membawa pseudowire Ethernet?",
                en: "The core supports only IP without MPLS. Which technology can still carry an Ethernet pseudowire?",
              },
              options: [
                { id: "RSVP-TE", en: "RSVP-TE" },
                { id: "SR-MPLS", en: "SR-MPLS" },
                { id: "L2TPv3", en: "L2TPv3" },
                { id: "AToM", en: "AToM" },
              ],
              answer: 2,
              why: {
                id: "L2TPv3 membungkus frame Layer 2 dalam paket IP. Tiga pilihan lainnya bergantung pada label MPLS.",
                en: "L2TPv3 wraps Layer 2 frames in IP packets. The other three depend on MPLS labels.",
              },
            },
            {
              q: {
                id: "Satu server terhubung ke dua leaf EVPN secara aktif-aktif. Apa peran designated forwarder?",
                en: "A server connects to two EVPN leaves in active-active mode. What does the designated forwarder do?",
              },
              options: [
                {
                  id: "Meneruskan trafik BUM ke server agar tidak ganda",
                  en: "Forwards BUM traffic to the server so it is not duplicated",
                },
                { id: "Membagikan alamat IP ke server", en: "Hands out IP addresses to the server" },
                { id: "Mengenkripsi link antar leaf", en: "Encrypts the link between the leaves" },
                { id: "Menjadi satu-satunya jalur untuk unicast", en: "Acts as the only path for unicast" },
              ],
              answer: 0,
              why: {
                id: "Dipilih lewat rute tipe 4. Trafik unicast tetap memakai kedua leaf.",
                en: "It is elected through type 4 routes. Unicast traffic still uses both leaves.",
              },
            },
            {
              q: {
                id: "`show mpls l2transport vc` menampilkan VC up, tetapi ping antar CE gagal. Pemeriksaan mana yang paling masuk akal berikutnya?",
                en: "`show mpls l2transport vc` shows the VC up, but pings between the CEs fail. Which check makes the most sense next?",
              },
              options: [
                { id: "Password enable di router P", en: "The enable password on the P router" },
                {
                  id: "Encapsulation dot1q dan rewrite tag di kedua PE",
                  en: "The dot1q encapsulation and tag rewrite on both PEs",
                },
                { id: "Nomor AS BGP di kedua CE", en: "The BGP AS numbers on both CEs" },
                { id: "Router ID OSPF di setiap CE", en: "The OSPF router ID on each CE" },
              ],
              answer: 1,
              why: {
                id: "VC up berarti label dan MTU sudah cocok. Tag VLAN yang berbeda membuat frame tiba tetapi dibuang.",
                en: "A VC that is up means labels and MTU match. Different VLAN tags make frames arrive and then be dropped.",
              },
            },
            {
              q: {
                id: "Mengapa provider memakai BGP autodiscovery pada VPLS besar?",
                en: "Why does a provider use BGP autodiscovery in a large VPLS?",
              },
              options: [
                { id: "Pseudowire tidak lagi membutuhkan label", en: "Pseudowires no longer need labels" },
                { id: "MAC address dipelajari lewat rute tipe 2", en: "MAC addresses are learned from type 2 routes" },
                {
                  id: "PE baru ditemukan tanpa mengubah konfigurasi neighbor di PE lain",
                  en: "New PEs are found without editing neighbors on the other PEs",
                },
                { id: "Split horizon bisa dimatikan dengan aman", en: "Split horizon can be safely disabled" },
              ],
              answer: 2,
              why: {
                id: "Autodiscovery hanya menemukan anggota VPN. MAC tetap dipelajari dari data plane, dan full mesh tetap dibuat otomatis.",
                en: "Autodiscovery only finds VPN members. MACs are still learned from the data plane, and the full mesh is still built automatically.",
              },
            },
          ],
        },
      ],
    },
  ],
  roadmap: [
    {
      day: 1,
      track: "ccna",
      title: { id: "Model OSI, TCP/IP, dan kabel", en: "OSI, TCP/IP, and cabling" },
      tasks: [
        {
          id: "Baca bagian model lapisan dan kabel di Ch 1",
          en: "Read the layer model and cabling sections in Ch 1",
        },
        { id: "Pasang simulator lab: Packet Tracer atau CML", en: "Install a lab simulator: Packet Tracer or CML" },
      ],
      chapters: ["ccna-1"],
    },
    {
      day: 2,
      track: "ccna",
      title: { id: "Subnetting IPv4 dan IPv6", en: "IPv4 and IPv6 subnetting" },
      tasks: [
        {
          id: "Kerjakan 20 soal subnetting tanpa kalkulator",
          en: "Work 20 subnetting problems without a calculator",
        },
        {
          id: "Hitung VLSM untuk satu kantor dengan 4 departemen",
          en: "Plan VLSM for one office with 4 departments",
        },
      ],
      chapters: ["ccna-1"],
    },
    {
      day: 3,
      track: "ccna",
      title: { id: "Switching, MAC learning, dan quiz Ch 1", en: "Switching, MAC learning, and the Ch 1 quiz" },
      tasks: [
        {
          id: "Amati tabel MAC berubah saat host saling ping",
          en: "Watch the MAC table change as hosts ping each other",
        },
        { id: "Selesaikan quiz Ch 1 dengan nilai minimal 80%", en: "Finish the Ch 1 quiz with at least 80%" },
      ],
      chapters: ["ccna-1"],
    },
    {
      day: 4,
      track: "ccna",
      title: { id: "VLAN, trunk 802.1Q, CDP, dan LLDP", en: "VLANs, 802.1Q trunks, CDP, and LLDP" },
      tasks: [
        { id: "Lab: 2 switch, 3 VLAN, 1 trunk", en: "Lab: 2 switches, 3 VLANs, 1 trunk" },
        {
          id: "Buat native VLAN mismatch dengan sengaja lalu perbaiki",
          en: "Create a native VLAN mismatch on purpose, then fix it",
        },
      ],
      chapters: ["ccna-2"],
    },
    {
      day: 5,
      track: "ccna",
      title: { id: "LACP, Rapid PVST+, wireless, dan quiz Ch 2", en: "LACP, Rapid PVST+, wireless, and the Ch 2 quiz" },
      tasks: [
        {
          id: "Lab: EtherChannel LACP dan pemilihan root bridge",
          en: "Lab: LACP EtherChannel and root bridge election",
        },
        { id: "Selesaikan quiz Ch 2", en: "Finish the Ch 2 quiz" },
      ],
      chapters: ["ccna-2"],
    },
    {
      day: 6,
      track: "ccna",
      title: { id: "Routing table dan static route", en: "Routing table and static routes" },
      tasks: [
        {
          id: "Prediksi rute terpilih memakai longest prefix match",
          en: "Predict the chosen route using longest prefix match",
        },
        { id: "Lab: floating static route sebagai cadangan", en: "Lab: a floating static route as backup" },
        { id: "Baca Ch 5 dan selesaikan quiz-nya", en: "Read Ch 5 and finish its quiz" },
      ],
      chapters: ["ccna-3", "ccna-5"],
    },
    {
      day: 7,
      track: "ccna",
      title: { id: "OSPFv2, HSRP, dan quiz Ch 3", en: "OSPFv2, HSRP, and the Ch 3 quiz" },
      tasks: [
        { id: "Lab: OSPF area 0 dengan 3 router", en: "Lab: OSPF area 0 with 3 routers" },
        { id: "Selesaikan quiz Ch 3", en: "Finish the Ch 3 quiz" },
      ],
      chapters: ["ccna-3"],
    },
    {
      day: 8,
      track: "ccna",
      title: { id: "NAT, DHCP, DNS, NTP, SNMP, dan Syslog", en: "NAT, DHCP, DNS, NTP, SNMP, and Syslog" },
      tasks: [
        { id: "Lab: PAT dan DHCP server di router yang sama", en: "Lab: PAT and a DHCP server on the same router" },
        { id: "Hafalkan 8 level severity syslog", en: "Memorize the 8 syslog severity levels" },
      ],
      chapters: ["ccna-4"],
    },
    {
      day: 9,
      track: "ccna",
      title: {
        id: "ACL, port security, otomasi, dan quiz Ch 4",
        en: "ACLs, port security, automation, and the Ch 4 quiz",
      },
      tasks: [
        { id: "Lab: extended ACL dan port security sticky", en: "Lab: an extended ACL and sticky port security" },
        {
          id: "Selesaikan quiz Ch 4 dan ulangi soal CCNA yang salah",
          en: "Finish the Ch 4 quiz and review your incorrect CCNA questions",
        },
      ],
      chapters: ["ccna-4"],
    },
    {
      day: 10,
      track: "ccnp",
      title: { id: "Desain campus, HA, dan SSO", en: "Campus design, HA, and SSO" },
      tasks: [
        { id: "Bandingkan desain 2-tier, 3-tier, dan fabric", en: "Compare 2-tier, 3-tier, and fabric designs" },
        {
          id: "Gambar topologi campus dengan StackWise Virtual",
          en: "Draw a campus topology with StackWise Virtual",
        },
      ],
      chapters: ["ccnp-1"],
    },
    {
      day: 11,
      track: "ccnp",
      title: {
        id: "Konsep SD-WAN, SD-Access, QoS, dan quiz Ch 1",
        en: "SD-WAN and SD-Access concepts, QoS, and the Ch 1 quiz",
      },
      tasks: [
        {
          id: "Baca konfigurasi MQC dan jelaskan perlakuan tiap kelas",
          en: "Read an MQC configuration and explain how each class is treated",
        },
        { id: "Selesaikan quiz Ch 1", en: "Finish the Ch 1 quiz" },
      ],
      chapters: ["ccnp-1"],
    },
    {
      day: 12,
      track: "ccnp",
      title: { id: "Hypervisor, VRF, dan GRE over IPsec", en: "Hypervisors, VRFs, and GRE over IPsec" },
      tasks: [
        { id: "Lab: dua VRF dengan subnet yang tumpang tindih", en: "Lab: two VRFs with overlapping subnets" },
        {
          id: "Lab: tunnel GRE yang dilindungi IPsec profile",
          en: "Lab: a GRE tunnel protected by an IPsec profile",
        },
      ],
      chapters: ["ccnp-2"],
    },
    {
      day: 13,
      track: "ccnp",
      title: { id: "LISP, VXLAN, dan quiz Ch 2", en: "LISP, VXLAN, and the Ch 2 quiz" },
      tasks: [
        {
          id: "Jelaskan peran ITR, ETR, MS, dan MR dengan kata sendiri",
          en: "Explain the ITR, ETR, MS, and MR roles in your own words",
        },
        { id: "Selesaikan quiz Ch 2", en: "Finish the Ch 2 quiz" },
      ],
      chapters: ["ccnp-2"],
    },
    {
      day: 14,
      track: "ccnp",
      title: { id: "RSTP dan MST", en: "RSTP and MST" },
      tasks: [
        {
          id: "Lab: MST dengan 2 instance dan root yang berbeda",
          en: "Lab: MST with 2 instances and different roots",
        },
        { id: "Uji Root Guard dan BPDU Guard", en: "Test Root Guard and BPDU Guard" },
      ],
      chapters: ["ccnp-3"],
    },
    {
      day: 15,
      track: "ccnp",
      title: { id: "EIGRP, OSPF multi-area, dan IS-IS", en: "EIGRP, multi-area OSPF, and IS-IS" },
      tasks: [
        {
          id: "Lab: OSPFv2 dan OSPFv3 dengan 3 area dan summarization",
          en: "Lab: OSPFv2 and OSPFv3 with 3 areas and summarization",
        },
        { id: "Bandingkan LSA tipe 1 sampai 7", en: "Compare LSA types 1 through 7" },
        { id: "Lab dan quiz Ch 8: IS-IS dua area", en: "Ch 8 lab and quiz: two-area IS-IS" },
        { id: "Lab dan quiz Ch 9: EIGRP named mode", en: "Ch 9 lab and quiz: EIGRP named mode" },
      ],
      chapters: ["ccnp-3", "ccnp-8", "ccnp-9"],
    },
    {
      day: 16,
      track: "ccnp",
      title: { id: "eBGP, iBGP, PBR, dan quiz Ch 3 dan 7", en: "eBGP, iBGP, PBR, and the Ch 3 and 7 quizzes" },
      tasks: [
        { id: "Lab: eBGP ke dua ISP lalu ubah best path", en: "Lab: eBGP to two ISPs, then change the best path" },
        {
          id: "Lab Ch 7: iBGP dengan route reflector dan next-hop-self",
          en: "Ch 7 lab: iBGP with a route reflector and next-hop-self",
        },
        { id: "Selesaikan quiz Ch 3 dan Ch 7", en: "Finish the Ch 3 and Ch 7 quizzes" },
      ],
      chapters: ["ccnp-3", "ccnp-7"],
    },
    {
      day: 17,
      track: "ccnp",
      title: { id: "NTP, PTP, NAT, HSRP, dan VRRP", en: "NTP, PTP, NAT, HSRP, and VRRP" },
      tasks: [
        { id: "Lab: HSRPv2 dengan object tracking", en: "Lab: HSRPv2 with object tracking" },
        { id: "Lab: PAT dan static NAT bersamaan", en: "Lab: PAT and static NAT together" },
      ],
      chapters: ["ccnp-4"],
    },
    {
      day: 18,
      track: "ccnp",
      title: { id: "Multicast dan quiz Ch 4", en: "Multicast and the Ch 4 quiz" },
      tasks: [
        {
          id: "Lab: PIM-SM dengan RP statis, lalu telusuri (*,G) dan (S,G)",
          en: "Lab: PIM-SM with a static RP, then trace (*,G) and (S,G)",
        },
        { id: "Selesaikan quiz Ch 4", en: "Finish the Ch 4 quiz" },
      ],
      chapters: ["ccnp-4"],
    },
    {
      day: 19,
      track: "ccnp",
      title: { id: "Network assurance dan quiz Ch 5", en: "Network assurance and the Ch 5 quiz" },
      tasks: [
        { id: "Lab: Flexible NetFlow, SPAN, dan IP SLA", en: "Lab: Flexible NetFlow, SPAN, and IP SLA" },
        { id: "Ambil konfigurasi interface lewat RESTCONF", en: "Read an interface configuration over RESTCONF" },
      ],
      chapters: ["ccnp-5"],
    },
    {
      day: 20,
      track: "ccnp",
      title: { id: "AAA, CoPP, Zero Trust, dan MACsec", en: "AAA, CoPP, Zero Trust, and MACsec" },
      tasks: [
        { id: "Lab: AAA TACACS+ dengan fallback lokal", en: "Lab: TACACS+ AAA with local fallback" },
        {
          id: "Baca kebijakan CoPP dan tentukan trafik yang dibatasi",
          en: "Read a CoPP policy and identify the policed traffic",
        },
      ],
      chapters: ["ccnp-6"],
    },
    {
      day: 21,
      track: "ccnp",
      title: { id: "Python, YANG, EEM, AI, dan quiz Ch 6", en: "Python, YANG, EEM, AI, and the Ch 6 quiz" },
      tasks: [
        {
          id: "Tulis script Python yang mengurai JSON perangkat",
          en: "Write a Python script that parses device JSON",
        },
        {
          id: "Selesaikan quiz Ch 6 dan ulangi soal CCNP yang salah",
          en: "Finish the Ch 6 quiz and review your incorrect CCNP questions",
        },
      ],
      chapters: ["ccnp-6"],
    },
    {
      day: 22,
      track: "ccie",
      title: { id: "MEC, tuning STP, MPLS, SR, dan L2VPN", en: "MEC, STP tuning, MPLS, SR, and L2VPN" },
      tasks: [
        { id: "Lab: MPLS L3VPN dengan 2 PE dan 2 CE", en: "Lab: MPLS L3VPN with 2 PEs and 2 CEs" },
        { id: "Telusuri label dari PE ke PE", en: "Trace the labels from PE to PE" },
        { id: "Lab dan quiz Ch 5: VPWS dan VPLS", en: "Ch 5 lab and quiz: VPWS and VPLS" },
      ],
      chapters: ["ccie-1", "ccie-5"],
    },
    {
      day: 23,
      track: "ccie",
      title: { id: "Redistribution, kebijakan BGP, dan quiz Ch 1", en: "Redistribution, BGP policy, and the Ch 1 quiz" },
      tasks: [
        {
          id: "Lab: mutual redistribution di dua titik dengan route tag",
          en: "Lab: two-point mutual redistribution with route tags",
        },
        { id: "Selesaikan quiz Ch 1", en: "Finish the Ch 1 quiz" },
      ],
      chapters: ["ccie-1"],
    },
    {
      day: 24,
      track: "ccie",
      title: { id: "Fabric SD-Access: underlay dan overlay", en: "SD-Access fabric: underlay and overlay" },
      tasks: [
        {
          id: "Gambar alur paket antar-edge: LISP lalu VXLAN",
          en: "Draw the edge-to-edge packet flow: LISP, then VXLAN",
        },
        {
          id: "Pelajari peran control plane, border, dan edge node",
          en: "Study the control plane, border, and edge node roles",
        },
      ],
      chapters: ["ccie-2"],
    },
    {
      day: 25,
      track: "ccie",
      title: { id: "Segmentasi, border handoff, dan quiz Ch 2", en: "Segmentation, border handoff, and the Ch 2 quiz" },
      tasks: [
        { id: "Rancang VN dan matriks SGT untuk satu campus", en: "Design VNs and an SGT matrix for one campus" },
        { id: "Selesaikan quiz Ch 2", en: "Finish the Ch 2 quiz" },
      ],
      chapters: ["ccie-2"],
    },
    {
      day: 26,
      track: "ccie",
      title: { id: "Arsitektur SD-WAN, OMP, dan TLOC", en: "SD-WAN architecture, OMP, and TLOCs" },
      tasks: [
        { id: "Telusuri proses onboarding WAN Edge", en: "Trace the WAN Edge onboarding process" },
        {
          id: "Bandingkan OMP route, TLOC route, dan service route",
          en: "Compare OMP routes, TLOC routes, and service routes",
        },
      ],
      chapters: ["ccie-3"],
    },
    {
      day: 27,
      track: "ccie",
      title: { id: "Kebijakan SD-WAN dan quiz Ch 3", en: "SD-WAN policies and the Ch 3 quiz" },
      tasks: [
        {
          id: "Tulis kebijakan hub-and-spoke dan app-aware routing",
          en: "Write hub-and-spoke and app-aware routing policies",
        },
        { id: "Selesaikan quiz Ch 3", en: "Finish the Ch 3 quiz" },
      ],
      chapters: ["ccie-3"],
    },
    {
      day: 28,
      track: "ccie",
      title: { id: "DMVPN, IPsec, dan QoS lanjut", en: "DMVPN, IPsec, and advanced QoS" },
      tasks: [
        { id: "Lab: DMVPN Phase 3 dengan IKEv2", en: "Lab: DMVPN Phase 3 with IKEv2" },
        { id: "Lab: hierarchical shaping di interface WAN", en: "Lab: hierarchical shaping on a WAN interface" },
      ],
      chapters: ["ccie-4"],
    },
    {
      day: 29,
      track: "ccie",
      title: { id: "802.1X, API, telemetry, dan quiz Ch 4", en: "802.1X, APIs, telemetry, and the Ch 4 quiz" },
      tasks: [
        { id: "Lab: langganan telemetry gRPC dial-out", en: "Lab: a gRPC dial-out telemetry subscription" },
        { id: "Selesaikan quiz Ch 4", en: "Finish the Ch 4 quiz" },
      ],
      chapters: ["ccie-4"],
    },
    {
      day: 30,
      track: "ccie",
      title: { id: "Simulasi akhir dan tinjauan", en: "Final simulation and review" },
      tasks: [
        {
          id: "Kerjakan ulang semua quiz di bawah 80% dalam mode Ujian",
          en: "Retake every quiz below 80% in Exam mode",
        },
        {
          id: "Simulasi 8 jam: desain, implementasi, dan troubleshooting satu topologi",
          en: "8-hour simulation: design, deploy, and troubleshoot one topology",
        },
        { id: "Susun rencana lab lanjutan untuk topik yang lemah", en: "Plan follow-up labs for your weak topics" },
      ],
      chapters: ["ccie-1", "ccie-2", "ccie-3", "ccie-4", "ccie-5"],
    },
  ],
};
