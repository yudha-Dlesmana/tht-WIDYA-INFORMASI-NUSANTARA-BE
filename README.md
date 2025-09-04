# Backend Project - Product Management API

Ini adalah backend API untuk sistem manajemen produk.  
API ini menangani **autentikasi** menggunakan JWT dan **operasi CRUD** untuk produk.  
Frontend (FE) akan menggunakan API ini untuk melakukan autentikasi pengguna dan mengelola produk.

---

## Teknologi

- Node.js
- Express.js
- PostgreSQL
- JWT (JSON Web Token)

---

## Cara Menjalankan

1. **Clone repository https://github.com/yudha-Dlesmana/tht-WIDYA-INFORMASI-NUSANTARA-BE.git**

2. install dependencies

```bash
npm install
```

3. buat .env

```env
PORT=8000
DATABASE_URL="postgresql://neondb_owner:npg_I1MS3spEZmxQ@ep-rough-resonance-adrlscjz-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

JWT_SECRET="ec20d0407fafa46f319c062d6540d84a"
```

4. jalankan server

```bash
npm run dev
```

## Endpoint

1. authentikasi

- Semua endpoint autentikasi ada di /auth:

### POST /auth/register

### POST /auth/login

2. profile

### GET /profile

3. CRUD Product

- Semua endpoint product berada di /product, service update dan delete hanya bisa dilakukan oleh user yang terdaftar sebagai pemilih product tersebut:

### POST /product --> Membuat produk baru (harus login).

### GET /product --> Mengambil semua produk milik pengguna yang login.

### GET /product/all --> Mengambil semua produk dari semua pengguna.

### GET /product/:productId --> Mengambil satu produk berdasarkan ID.

### PATCH /product/:productId --> Mengupdate produk berdasarkan ID (harus login).

### DELETE /product/:productId --> Menghapus produk berdasarkan ID (harus login).
