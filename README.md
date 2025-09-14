# Buyer Leads App

A mini **Buyer Lead Intake** application built with **Next.js (App Router)**, **TypeScript**, **Prisma**, and **Tailwind CSS**.  
This app allows users to **create, view, edit, and manage buyer leads**, with CSV import/export, SSR pagination, filters, and history tracking.

---

## Features

### Core Functionality

- **CRUD Operations**  
  - Create a buyer lead with validation  
  - List buyers with pagination, filters, and debounced search  
  - View/Edit buyers with concurrency check (`updatedAt`)  
  - Delete buyers (only owner can delete)  

- **Buyer History Tracking**  
  - Tracks last 5 changes per buyer  
  - Shows `changedBy`, `changedAt`, and diff of changed fields  

- **CSV Import/Export**  
  - Import buyers from CSV (max 200 rows, validated per row)  
  - Export filtered buyer list to CSV  

- **Validation & Safety**  
  - Zod validation on client and server  
  - Ownership checks: users can only edit/delete their own leads  
  - Rate limiting (per user/IP)  

- **Styling**  
  - Tailwind CSS  
  - Accessible forms and tables  

- **Unit Testing**  
  - Example test for budget validator  

---

### Optional / Nice-to-haves Implemented

- None (could add tag chips, status quick-actions, full-text search)  

---

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS  
- **Backend / DB:** Prisma + SQLite (can be replaced with Postgres/Supabase)  
- **Validation:** Zod  
- **Auth:** Demo login (placeholder, can replace with magic link or Supabase Auth)  

---

## Folder Structure

```text
buyer-leads-app/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── buyers/
│   │   ├── page.tsx
│   │   ├── new/page.tsx
│   │   ├── [id]/page.tsx
│   │   ├── import/page.tsx
│   │   └── export/route.ts
│   ├── api/
│   │   ├── buyers/route.ts
│   │   └── buyers/[id]/route.ts
│   │   └── import/route.ts
│   └── auth/route.ts
├── components/
│   ├── forms/BuyerForm.tsx
│   ├── BuyerTable.tsx
│   ├── SearchFilterBar.tsx
│   ├── History.tsx
│   └── ui/
├── lib/
│   ├── db.ts
│   ├── validation.ts
│   ├── csv.ts
│   ├── auth.ts
│   └── rate-limit.ts
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── tests/
│   └── validation.test.ts
├── .env
├── package.json
├── tsconfig.json
└── next.config.js
```

## Setup Instructions
1. Clone Repo
```
git clone <repo-url>
cd buyer-leads-app
```

2. Install Dependencies
```
npm install
```

3. Environment Variables

Create .env file in the root:
```
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```
You can switch DATABASE_URL to Postgres/Supabase if required.

4. Run Migrations
```
npx prisma migrate dev --name init
```

5. Run Dev Server
```
npm run dev
```
Open http://localhost:3000 in your browser.

6. Run Tests
```
npm run test
```

## Design Notes

- Validation: All forms are validated with Zod on client and server.
- SSR & Pagination: List page uses server-side pagination (page size 10) with filters and search synced in URL.
- Ownership Enforcement: Users can only edit/delete leads they own (ownerId).
- Concurrency: Edit page checks updatedAt to prevent overwriting changes.
- Rate Limiting: Simple in-memory per-user/IP limiter on create/update.
- CSV Import/Export: Import validates rows and inserts valid rows in a transaction. Export respects filters/search.

## What’s Done

- Full CRUD functionality ✅
- SSR list with filters, search, pagination ✅
- CSV import/export ✅
- Buyer history (last 5 changes) ✅
- Validation (Zod) ✅
- Concurrency check ✅
- Ownership enforcement ✅
- Tailwind CSS styling ✅
- Unit test ✅
- Rate limiting ✅

## What’s Skipped / Optional

- Tag chips with typeahead
- Status quick-actions dropdown
- Full-text search in notes

These can be added later as enhancements.

## Screenshots

(Add screenshots if required: create, list, edit, import/export)

## Author

Ayush Rai – Full Stack Developer  
Email: ayushrai803@gmail.com
