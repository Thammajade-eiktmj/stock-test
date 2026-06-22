# Stock Management System

ระบบจัดการสต้อกสินค้าและ checkout พร้อม transaction แบบ full-stack ประกอบด้วย REST API, Web Frontend และ Mobile App

## Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| API      | ASP.NET Core (.NET), Dapper, PostgreSQL |
| Frontend | Next.js 14, TypeScript, TailwindCSS     |
| Mobile   | React Native (Expo), NativeWind         |
| Database | PostgreSQL                              |

## Project Structure

```
stock-test/
├── api/          # ASP.NET Core Web API
├── frontend/     # Next.js Web App
├── mobile/       # React Native (Expo) App
└── init.sql      # Database schema + seed data
```

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/)
- [PostgreSQL 14+](https://www.postgresql.org/)
- [Expo Go](https://expo.dev/go) (สำหรับ mobile)

---

## Getting Started

### 1. Database

สร้าง database และ import schema + seed data:

```bash
psql -U postgres -c "CREATE DATABASE stockdb;"
psql -U postgres -d stockdb -f init.sql
```

Database จะมีตาราง `products` และ `stock` พร้อม seed data สินค้า 8 รายการ

### 2. API

```bash
cd api
dotnet restore
dotnet run
```

API จะรันที่ `http://localhost:5000`  
Scalar API Docs: `http://localhost:5000/scalar`

> **หมายเหตุ**: แก้ไข connection string ใน `api/appsettings.json` ให้ตรงกับ PostgreSQL ของตัวเอง

```json
"ConnectionStrings": {
  "DefaultConnection": "Host=localhost;Port=5432;Database=stockdb;Username=postgres;Password=YOUR_PASSWORD"
}
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Web App จะรันที่ `http://localhost:3000`

### 4. Mobile

```bash
cd mobile
npm install
npx expo start
```

สแกน QR code ด้วย Expo Go หรือเปิด simulator ด้วย `i` (iOS) / `a` (Android)

---

## API Endpoints

### `GET /api/products`

ดึงรายการสินค้าพร้อมจำนวนสต้อก

**Response:**
```json
[
  {
    "id": 1,
    "code": "P001",
    "name": "กาแฟดำ 3in1 เนสกาแฟ",
    "price": 25.00,
    "quantity": 50
  }
]
```

### `POST /api/checkout`

ทำ checkout และตัดสต้อกสินค้า (ใช้ database transaction)

**Request:**
```json
{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "ชำระเงินสำเร็จ",
  "total": 85.00,
  "items": [
    {
      "productId": 1,
      "code": "P001",
      "name": "กาแฟดำ 3in1 เนสกาแฟ",
      "price": 25.00,
      "quantity": 2,
      "subtotal": 50.00
    }
  ]
}
```

**Error cases:**
- `400` — ไม่มีสินค้าในตะกร้า / ข้อมูลไม่ถูกต้อง
- `400` — สินค้าในสต้อกไม่เพียงพอ
- `400` — ไม่พบสินค้า

---

## Database Schema

```sql
products (id, code, name, price, created_at)
stock    (id, product_id → products.id, quantity, updated_at)
```

Checkout ใช้ `SELECT ... FOR UPDATE` เพื่อป้องกัน race condition เมื่อมีหลาย request พร้อมกัน
