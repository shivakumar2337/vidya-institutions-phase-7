# Phase 4 — Academic Management

Added database models, APIs and Admin UI for:
- Enrollments
- Attendance
- Study Materials
- Assignments
- Assignment submissions data model
- Student progress

## Database update
After configuring `.env`:
npm install
npx prisma generate
npx prisma db push
npm run seed
npm run dev

## Phase 5 recommendation
- Real searchable dropdowns instead of manual IDs
- Trainer-specific batch screens
- Student-specific course/material/assignment screens
- Assignment submission UI
- Server-side authorization middleware
- Edit/delete actions
- Certificate generation
- Payments and receipts
