# MindBridge API

Express API with a MySQL connection pool and Socket.IO.

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

Configure your MySQL connection in `.env`. The initial health endpoint is `GET /api/health`.

## Structure
- `src/config`: environment and database configuration
- `src/controllers`: request handlers
- `src/middleware`: shared request/error middleware
- `src/routes`: API route composition
- `src/sockets`: Socket.IO event registration
