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

## Routes

Public contact form route:

```txt
POST /api/inquiries
```

Protected admin routes. Send your admin key in the `x-admin-key` header:

```txt
GET /api/inquiries
PATCH /api/inquiries/:id/status
DELETE /api/inquiries/:id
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
