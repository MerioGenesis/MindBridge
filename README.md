# MindBridge

A platform where users can discover therapists, explore their specialisations and book appointments.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MySQL
- Realtime: Socket.IO

## Local development
1. Install dependencies in both `client` and `server`.
2. Copy `client/.env.example` and `server/.env.example` to `.env` files in their respective folders.
3. Configure a local MySQL database using the server environment variables.
4. Start the API: `cd server && npm run dev`.
5. Start the frontend: `cd client && npm run dev`.

API health check: `GET /api/health`.
