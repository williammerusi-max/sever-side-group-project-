# Math Eval Server

Node.js + Express + TypeScript (strict) + MySQL

## Setup
1. Copy `.env.example` to `.env` and fill values.
2. Create DB/table using `src/db/migrations/001_create_evaluations.sql`
3. Install and run:

```bash
npm install
npm run dev
```

## Routes
- POST `/api/evaluations` body: `{ "value1": number, "value2": number, "operation": "add"|"sub"|"mul"|"div" }`
- GET `/api/evaluations`
