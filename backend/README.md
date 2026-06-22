# GND Seeds Backend

Express API for storing contact page inquiries in MongoDB.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example`:

```bash
copy .env.example .env
```

3. Add your MongoDB Atlas connection string to `MONGO_URI`.

4. Start the API:

```bash
npm run dev
```

The API runs at `http://localhost:5000` by default.

For deployed frontend builds, set `VITE_API_URL` to the deployed API URL. `http://localhost:5000/api` only works from the same machine that is running the backend.

## Routes

API status routes:

```txt
GET /api
GET /api/health
```

Public contact form route:

```txt
POST /api/inquiries
GET /api/products
GET /api/catalog
GET /api/catalog/download
```

Protected admin routes. Send your admin key in the `x-admin-key` header:

```txt
POST /api/admin/login
POST /api/admin/logout
GET /api/inquiries
PATCH /api/inquiries/:id/status
DELETE /api/inquiries/:id
POST /api/products
POST /api/products/:productId/varieties
POST /api/uploads/image
POST /api/catalog
```

## Inquiry Fields

```json
{
  "fullName": "Rajesh Kumar",
  "phone": "9876543210",
  "email": "rajesh@example.com",
  "state": "Punjab",
  "message": "I want to become a distributor."
}
```

Inquiry status values:

```txt
pending
ongoing
resolved
```
