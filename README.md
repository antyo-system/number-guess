🎯 Number Guessing Game (CLI Edition)

Sebuah game sederhana berbasis Command Line (CLI) untuk menebak angka acak antara 1–100.
Dibuat menggunakan Node.js dengan dukungan warna, emoji, dan sistem skor tinggi.

🚀 Fitur Utama
Fitur	Deskripsi
🎮 Gameplay Intuitif	Komputer memilih angka acak antara 1–100 dan pemain menebaknya
💪 Level Kesulitan	3 level: Easy (10 kesempatan), Medium (5), Hard (3)
💬 Feedback Langsung	Tampilkan apakah angka tebakan terlalu besar/kecil
⏱️ Timer	Hitung berapa detik pemain butuh untuk menebak angka
💬 Hint System	Memberi clue bila tebakan sudah mendekati (jarak ≤ 10)
🏆 High Score System	Simpan skor terbaik tiap level di highscore.json
🔁 Multi-round Mode	Main terus hingga pemain memilih keluar
🌈 Emoji Mode	Efek warna dan emosi untuk pengalaman lebih hidup
🧩 Struktur Folder
number-guess/
├── index.js
├── highscore.json
└── package.json

⚙️ Instalasi
1️⃣ Clone Repository
git clone https://github.com/antyo-system/number-guess.git
cd number-guess

2️⃣ Install Dependencies
npm install

3️⃣ Jalankan Game
node index.js

🕹️ Contoh Gameplay
🎮 Welcome to the Number Guessing Game v2!
I'm thinking of a number between 1 and 100.

Select difficulty:
1. Easy (10 chances)
2. Medium (5 chances)
3. Hard (3 chances)
Enter your choice (1/2/3): 2

You selected difficulty 2. You have 5 chances.

Enter your guess: 45
⚠️ Hint: You are very close! (diff = 8)
❌ Too low! Try again.

Enter your guess: 53
🎉 Congratulations! You guessed the number in 2 attempts.
⏱️ Time taken: 5.12 seconds
🏆 New High Score!

🧠 Logic Dasar

Program menghasilkan angka acak (1–100).

Pemain memilih level kesulitan.

Pemain menebak angka hingga benar atau kesempatan habis.

Jika benar → tampilkan waktu & jumlah percobaan.

Jika salah → tampilkan petunjuk (lebih besar/kecil).

Simpan hasil terbaik ke highscore.json.

📦 Dependencies
Package	Fungsi
chalk	Memberi warna dan emoji di terminal
readline-sync	Membaca input user langsung dari terminal
fs (File System)	Menyimpan data skor tinggi ke file JSON
🔧 Perbaikan Error Umum
❗ SyntaxError: Unexpected end of JSON input

Artinya file highscore.json kosong.
Solusi cepat: buka file dan isi dengan:

{}


Atau gunakan versi kode terbaru yang otomatis membuat file kosong bila belum ada.

📄 License

MIT License © 2025 Antyo System

🌟 Rencana Versi Berikutnya (v3)
Fitur	Deskripsi
🧑‍💻 Player Name Input	Setiap skor disimpan dengan nama pemain
🧾 Leaderboard	Menampilkan Top 5 pemain tercepat
🎵 Sound Mode	Tambah efek suara CLI (beep / ding)
🔢 Custom Range	Pilih rentang angka (misal 1–500)
https://roadmap.sh/projects/number-guessing-game