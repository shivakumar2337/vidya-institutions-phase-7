# Phase 6 — Payments, Certificates, Reviews and Reports

Added:
- Payment database model and API
- Payment management screen
- Certificate database model and issuance API
- Certificate management screen
- Unique certificate number generation
- Submission review/scoring API and screen
- Institution reports API and analytics dashboard
- Revenue, enrollment, attendance and certificate summaries

Database update:
npm install
npx prisma generate
npx prisma db push
npm run seed
npm run dev

Production requirements still recommended:
- Protect every mutation API with server-side ADMIN/TRAINER authorization
- Use database transactions and audit logs
- Integrate a real payment gateway rather than treating manual payment records as gateway confirmation
- Generate branded PDF certificates and receipts
- Add secure cloud file storage
- Add email/WhatsApp notifications
- Add password reset, verification, rate limiting and CSRF protections
- Add automated tests and deployment pipeline
