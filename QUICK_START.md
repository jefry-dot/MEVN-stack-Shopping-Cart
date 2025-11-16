# Quick Start Guide - MEVN Shopping Cart

## Langkah Cepat untuk Memulai

### 1. Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies (buka terminal baru)
cd client
npm install
```

### 2. Jalankan MongoDB

```bash
# Pastikan MongoDB sudah terinstall dan jalankan
mongod
```

### 3. Tambahkan Sample Data

```bash
# Di folder server
cd server
npm run seed
```

Ini akan membuat:
- **2 Users:**
  - Admin: admin@example.com / admin123
  - User: john@example.com / user123
- **15 Products** di berbagai kategori

### 4. Jalankan Backend Server

```bash
# Di folder server
npm run dev
```

Server berjalan di: http://localhost:5000

### 5. Jalankan Frontend (Terminal Baru)

```bash
# Di folder client
cd client
npm run dev
```

Frontend berjalan di: http://localhost:3000

### 6. Buka Browser

Akses: **http://localhost:3000**

### 7. Login

Gunakan salah satu akun:
- **Admin:** admin@example.com / admin123
- **User:** john@example.com / user123

---

## Fitur yang Bisa Dicoba

1. **Browse Products** - Lihat semua produk
2. **Filter & Search** - Cari produk berdasarkan kategori atau nama
3. **Add to Cart** - Tambahkan produk ke keranjang
4. **Checkout** - Proses checkout dan buat order
5. **View Orders** - Lihat riwayat order
6. **Profile** - Update profil user

### Untuk Admin:
Login sebagai admin untuk:
- Tambah produk baru
- Edit produk
- Hapus produk
- Lihat semua orders

---

## Command Reference

### Backend (server folder)
```bash
npm run dev          # Jalankan server (development)
npm start            # Jalankan server (production)
npm run seed         # Tambah sample data
npm run seed:destroy # Hapus semua data
```

### Frontend (client folder)
```bash
npm run dev          # Jalankan development server
npm run build        # Build untuk production
npm run preview      # Preview production build
```

---

## Troubleshooting

### MongoDB tidak bisa connect?
```bash
# Pastikan MongoDB service running
mongod

# Atau jika pakai Windows service:
net start MongoDB
```

### Port sudah digunakan?
Edit file `.env` di folder server dan ubah PORT

### Data tidak muncul?
Jalankan ulang seeder:
```bash
cd server
npm run seed
```

---

## Apa Selanjutnya?

Baca file `CARA_TAMBAH_DATA.md` untuk cara menambahkan data manual
