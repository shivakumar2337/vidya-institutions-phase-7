# Phase 2 — Authentication and Core Admin APIs

## Added
- PostgreSQL/Prisma client foundation
- Password hashing with bcrypt
- JWT session cookie login
- Role-aware redirect after login
- Logout API
- Student create/list API
- Trainer create/list API
- Course create/list API
- Batch create/list API
- Database seed file with initial admin and courses

## Setup
1. Install Node.js 18+ and PostgreSQL.
2. Copy `.env.example` to `.env`.
3. Set `DATABASE_URL` and a strong `JWT_SECRET`.
4. Run:
   npm install
   npx prisma generate
   npx prisma db push
   npx tsx prisma/seed.ts
   npm run dev

## Temporary seeded admin
Email: admin@vidyainstitutions.com
Password: ChangeMe123!

Change the seeded password before any real deployment.

## Next production phase
- Middleware/route protection for every portal
- Admin management screens connected to the APIs
- Edit/delete actions with authorization checks
- Enrollment and attendance database models
- Assignments, submissions and materials
- Payment records and receipts
- Certificate generation
- Reporting dashboard
