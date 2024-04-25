# Finance Tracker

A personal finance tracker dashboard built with Next.js 14 and Drizzle ORM.

## Features

- Track income and expenses
- Categorize transactions
- Add notes to transactions
- View spending breakdown by category
- Filter and search transactions
- Dashboard with summary cards and charts

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Database:** SQLite via better-sqlite3
- **ORM:** Drizzle ORM
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Push the database schema:

```bash
npm run db:push
```

3. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Database

This project uses SQLite for simplicity — no external database setup required. The database file (`sqlite.db`) is created automatically in the project root.

To view and manage data with Drizzle Studio:

```bash
npm run db:studio
```
