# Learning Insight

Proyek capstone program ASAH (Dicoding × Accenture). Aplikasi web untuk melihat
gambaran belajar seorang pengguna: progres nilai, gaya belajar, dan rekomendasi
materi.

## Isi

**Frontend** (`Learning Insight/frontend`)

- Register dan login, dengan halaman yang hanya bisa dibuka setelah login.
- Dashboard: persentase progres, rata-rata nilai, waktu belajar paling produktif,
  tipe gaya belajar, dan daftar rekomendasi.
- Grafik riwayat nilai dengan Recharts.
- Halaman Insights, Progress, dan Settings, dengan sidebar navigasi.

**Backend** (`Learning Insight/backend`)

- REST API Express dengan endpoint `POST /register` dan `POST /login`.
- Password di-hash dengan bcrypt, login mengembalikan token JWT.
- Data pengguna disimpan di SQLite.

## Status

Autentikasi sudah tersambung ke backend. Data dashboard masih berupa data contoh
dari `frontend/src/api.js`, yang disiapkan untuk diganti dengan endpoint model
machine learning saat sudah tersedia.

## Teknologi

React 19, React Router, Tailwind CSS, Recharts, Axios, Express 5, SQLite,
bcryptjs, jsonwebtoken.

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
# backend, berjalan di http://localhost:4000
cd "Learning Insight/backend"
npm install
node server.js

# frontend, di terminal lain, berjalan di http://localhost:5173
cd "Learning Insight/frontend"
npm install
npm run dev
```

Buat akun lewat halaman Register, lalu login.
