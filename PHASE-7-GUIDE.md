# Phase 7 — Production Features Foundation

Added:
- Public course enquiry form and enquiry API
- Enquiry status-ready database model
- Testimonials database model, API and Admin screen
- Audit log database model and Admin screen
- Uploaded-file metadata model for future cloud storage
- Branded PDF certificate generation endpoint
- Branded PDF payment receipt generation endpoint
- Shared session/role helper for API authorization
- Additional role checks on new sensitive endpoints

## Database update
npm install
npx prisma generate
npx prisma db push
npm run seed
npm run dev

## PDF endpoints
Certificate:
GET /api/certificates/{certificate-id}/pdf

Receipt:
GET /api/payments/{payment-id}/receipt

## Important production work still required
- Apply `requireRole` authorization consistently to every older CRUD API.
- Ensure students can download only their own certificates/receipts, not another student's record by ID.
- Use object storage such as S3-compatible storage for real uploads; do not store large files in the application filesystem.
- Add file type/size validation and malware scanning.
- Add rate limiting, CSRF protection, password reset, email verification and MFA option for administrators.
- Add real email/WhatsApp providers only after credentials and consent rules are configured.
- Add automated tests and deployment configuration.
