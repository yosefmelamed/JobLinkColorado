# Job Board Backend (Express + TypeScript + Prisma)

This repository is a starter backend for a job posting site. It includes:

- Auth with signup, login, email confirmation (send real emails via SMTP settings)
- JWT authentication (token includes `userId` and `role`)
- Controllers and routes for jobs, companies, employer/employee profiles
- Chat functionality via REST and Socket.IO
- Prisma schema for the database (SQLite by default)

Quick start

1. Copy `.env.example` to `.env` and update values.

2. Install dependencies:

```bash
npm install
```

3. Generate Prisma client and run migrations:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Run development server:

```bash
npm run dev
```

API overview

- `POST /api/auth/signup` - body: `{ email, password, role }` role: `EMPLOYER` | `EMPLOYEE`
- `POST /api/auth/login` - body: `{ email, password }` -> returns `{ token }`
- `GET /api/auth/confirm?token=...` - confirm email
- Jobs: `/api/jobs`
- Companies: `/api/companies`
- Profiles: `/api/profiles`
- Chat: `/api/chat`

Socket.IO

Connect to server and emit `join` with conversation id to receive messages for that conversation. Emit `message` with `{ conversationId, senderId, content }` to send.

Notes

- This is starter code. Add validation, rate-limiting, and production-ready email handling before deploying.
