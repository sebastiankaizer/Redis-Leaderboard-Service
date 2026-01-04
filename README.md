# Redis Leaderboard Service 🏆

![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-ZSET-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Express](https://img.shields.io/badge/Express-Fast-000000?style=for-the-badge&logo=express&logoColor=white)

Selamat datang di **Redis Leaderboard Service**. Ini adalah backend service sederhana namun *sangat cepat* yang saya buat untuk menangani sistem ranking (papan klasemen) secara real-time. Proyek ini membuktikan bahwa kita bisa membangun fitur leaderboard yang *scalable* tanpa harus membebani database utama.

---

## 🔥 Kenapa Project Ini Dibuat? (Engineering Decision)

Sebagai backend engineer, kita sering dihadapkan pada masalah klasik saat membuat fitur leaderboard untuk game atau aplikasi gamifikasi: **"Bagaimana cara menampilkan ranking 1 juta user secara real-time tanpa membuat server meledak?"**

Jika kita menggunakan database SQL biasa (PostgreSQL/MySQL):
1. Kita harus melakukan query `SELECT * FROM users ORDER BY score DESC LIMIT 10`.
2. Kompleksitas algoritmanya adalah **O(N log N)**. Semakin banyak user (N), semakin lambat query-nya.
3. Database akan "*choke*" (tersedak) saat traffic tinggi.

**Solusi Saya: Redis Sorted Sets (ZSET)**
Saya memilih menggunakan Redis karena struktur data **ZSET** didesain khusus untuk kasus ini:
- Operasi Insert (ZADD) dan Retrieve (ZREVRANGE) hanya memakan kompleksitas **O(log N)**.
- Jauh lebih efisien daripada sorting ulang seluruh tabel di SQL.
- Latency response bisa ditekan hingga di bawah 1 milidetik (*sub-millisecond*), bahkan dengan jutaan data.

---

## 🛠 Tech Stack

Teknologi yang saya gunakan untuk membangun service ini:

- **Runtime**: Node.js (via TypeScript)
- **Database**: Redis (Containerized via Docker)
- **Framework**: Express.js
- **Client Library**: `ioredis` (Driver Redis yang robust untuk Node.js)
- **Dev Tools**: Docker Compose, ts-node

---

## 🚀 Cara Menjalankan (Step-by-Step)

Pastikan di komputer Anda sudah terinstall **Docker** dan **Node.js**.

### Langkah 1: Clone & Install Dependencies
Clone repository ini dan masuk ke direktorinya, lalu install library yang dibutuhkan:

```bash
git clone https://github.com/sebastiankaizer/Redis-Leaderboard-Service.git
cd Redis-Leaderboard-Service
npm install
```

### Langkah 2: Nyalakan Database
Saya sudah menyiapkan konfigurasi Redis di `docker-compose.yml`. Jalankan perintah ini untuk menyalakan Redis di background:

```bash
docker-compose up -d
```

### Langkah 3: Isi Data Dummy (Penting!)
Agar simulasi terasa nyata, saya membuat "script ajaib" untuk men-generate **1.000 player** dengan skor acak secara instan. Jalankan script ini:

```bash
npm run seed
```
> *Tunggu sebentar sampai proses seeding selesai. Script ini akan membanjiri Redis dengan data user dummy untuk testing beban.*

### Langkah 4: Jalankan Server
Nyalakan server aplikasi:

```bash
npm run dev
```
Server akan berjalan di `http://localhost:3000`.

---

## 🔌 Dokumentasi API

Berikut adalah endpoint yang bisa Anda tes menggunakan Postman atau CURL.

### 1. Submit Score (Upsert)
Menambahkan skor baru atau mengupdate skor user yang sudah ada. Redis ZSET otomatis akan mengurutkan ulang rankingnya.

- **Endpoint**: `POST /api/score`
- **Body**:
  ```json
  {
    "username": "SuperPlayer99",
    "score": 1500
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Score updated!"
  }
  ```

### 2. Get Top 10 Leaderboard
Mengambil daftar 10 pemain teratas beserta skornya.

- **Endpoint**: `GET /api/leaderboard`
- **Response**:
  ```json
  [
    { "rank": 1, "username": "Player_842", "score": 9850 },
    { "rank": 2, "username": "Player_102", "score": 9720 },
    ...
  ]
  ```

### 3. Get User Rank
Mengecek posisi ranking user tertentu di antara ribuan user lainnya.

- **Endpoint**: `GET /api/rank/:username`
- **Contoh**: `GET /api/rank/SuperPlayer99`
- **Response**:
  ```json
  {
    "username": "SuperPlayer99",
    "globalRank": 45,
    "score": 1500
  }
  ```

---

## 📂 Struktur Proyek

Berikut adalah gambaran ringkas struktur kode saya:

```
.
├── src/
│   ├── redisClient.ts      # Setup koneksi ke Redis menggunakan ioredis
│   ├── leaderboardService.ts # Core Logic (ZADD, ZREVRANGE) pembungkus command Redis
│   ├── seed.ts             # Script utilitas untuk seeding 1.000 data player dummy
│   └── index.ts            # Entry point server Express & definisi Routing API
├── docker-compose.yml      # Konfigurasi container Redis (Port 6379)
├── package.json            # Daftar dependencies project
└── tsconfig.json           # Konfigurasi TypeScript
```

---

## 🧪 Pembuktian Performa

Silakan tantang kode ini!
1. Pastikan Anda sudah menjalankan `npm run seed`.
2. Hit endpoint `/api/leaderboard`.
3. Lihat response time-nya.

Anda akan melihat bahwa hasilnya dikembalikan dalam waktu yang sangat singkat (**< 5ms** di localhost), membuktikan efisiensi O(log N) dari Redis Sorted Sets untuk kasus penggunaan Leaderboard.

---

*Project Portofolio ini dibuat oleh **Kevin** sebagai demonstrasi implementasi High Performance Backend.*
