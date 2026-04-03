<<<<<<< HEAD
# FinTrack — Financial Dashboard

A modern, responsive financial dashboard built with React, TypeScript, and Tailwind CSS.

## Features

- **Summary Cards** — Total Balance, Income, Expenses
- **Balance Trend** — Area chart (income vs expenses over 6 months)
- **Spending Breakdown** — Donut chart by category
- **Transactions** — Searchable, filterable, sortable table with CSV export
- **Role-Based UI** — Admin (CRUD) / Viewer (read-only), switchable via dropdown
- **Insights** — Top category, monthly comparison, savings rate, avg transaction
- **Dark Mode** — Toggle with localStorage persistence
- **Responsive** — Mobile, tablet, and desktop
- **Animations** — Framer Motion transitions

## Tech Stack

React 18 · TypeScript · Tailwind CSS · shadcn/ui · Recharts · Framer Motion · React Context

## Setup

```bash
npm install
npm run dev
```

## Architecture

- `src/contexts/AppContext.tsx` — Global state (transactions, filters, role, dark mode)
- `src/data/mockData.ts` — Transaction generator and category config
- `src/components/dashboard/` — Header, SummaryCards, BalanceTrend, SpendingBreakdown, TransactionsTable, InsightsPanel
- `src/pages/Index.tsx` — Main layout with tabbed navigation
=======
# fintracker
>>>>>>> 3732ac36262c0c4cd0cdf0237054365adea2a0b5
