# Cara Menambahkan Data ke Database

Ada 3 cara untuk menambahkan data ke database:

## 1. Menggunakan Seeder Script (Paling Mudah - Recommended)

Script seeder akan menambahkan sample users dan 15 sample products secara otomatis.

### Langkah-langkah:

1. Pastikan MongoDB sudah running
2. Buka terminal di folder `server`
3. Jalankan command:

```bash
cd server
npm run seed
```

### Hasil:
- 2 users akan ditambahkan (1 admin, 1 user biasa)
- 15 products akan ditambahkan (berbagai kategori)

### Login Credentials yang dibuat:

**Admin:**
- Email: admin@example.com
- Password: admin123

**User:**
- Email: john@example.com
- Password: user123

### Untuk menghapus semua data:
```bash
npm run seed:destroy
```

---

## 2. Melalui API dengan Postman/Thunder Client

### A. Register User Baru

**Endpoint:** `POST http://localhost:5000/api/auth/register`

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### B. Login untuk mendapatkan Token

**Endpoint:** `POST http://localhost:5000/api/auth/login`

**Body (JSON):**
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

**Response:** Anda akan mendapat token. Copy token tersebut.

### C. Tambah Product (Perlu Admin)

**Endpoint:** `POST http://localhost:5000/api/products`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Body (JSON):**
```json
{
  "name": "Laptop Dell XPS 13",
  "description": "Powerful ultrabook with Intel i7 processor",
  "price": 1299.99,
  "category": "Electronics",
  "stock": 10,
  "image": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500"
}
```

---

## 3. Langsung ke MongoDB (Manual)

### Menggunakan MongoDB Compass:

1. Buka MongoDB Compass
2. Connect ke `mongodb://localhost:27017`
3. Pilih database `mevn-shopping-cart`
4. Pilih collection (users atau products)
5. Klik "Add Data" > "Insert Document"
6. Masukkan data dalam format JSON

### Menggunakan MongoDB Shell:

```bash
# Masuk ke MongoDB shell
mongosh

# Pilih database
use mevn-shopping-cart

# Tambah product
db.products.insertOne({
  name: "Sample Product",
  description: "This is a sample product",
  price: 99.99,
  category: "Electronics",
  stock: 20,
  image: "https://via.placeholder.com/300",
  isActive: true,
  ratings: {
    average: 0,
    count: 0
  },
  createdAt: new Date(),
  updatedAt: new Date()
})

# Lihat semua products
db.products.find().pretty()
```

---

## Tips Tambahan

### Kategori yang Tersedia:
- Electronics
- Clothing
- Food
- Books
- Home
- Sports
- Other

### URL Gambar Gratis (Unsplash):
- Electronics: `https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500`
- Clothing: `https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500`
- Food: `https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500`
- Books: `https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500`
- Home: `https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500`
- Sports: `https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500`

### Membuat User jadi Admin:

```bash
# Masuk ke MongoDB shell
mongosh

# Pilih database
use mevn-shopping-cart

# Update user menjadi admin
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)
```

---

## Troubleshooting

### Error: "User already exists"
Gunakan email yang berbeda atau hapus user yang lama:
```bash
npm run seed:destroy
npm run seed
```

### Error: "MongoDB connection failed"
Pastikan MongoDB sudah running:
```bash
mongod
```

### Tidak bisa tambah product (403 Forbidden)
Pastikan user yang login adalah admin. Cek role di database atau gunakan akun admin@example.com
