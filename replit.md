# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### expense-tracker (React + Vite)
- **Preview path**: `/`
- **Purpose**: Mobile-first expense tracker with localStorage persistence
- **Features**:
  - Calendar view with per-day income/expense indicators
  - Add income and expenses with categories
  - Click any day to see that day's transactions
  - Monthly budget tracking with progress bar
  - Pie chart showing spending by category (Insights tab)
  - Savings jar with progress tracking
  - Four pages: Calendar, All Transactions, Insights, Savings
- **Data storage**: localStorage (no backend needed)
- **Key files**:
  - `src/lib/storage.ts` — all localStorage CRUD operations and types
  - `src/hooks/useTransactions.ts` — transaction state hook
  - `src/components/` — CalendarView, AddTransactionModal, TransactionList, SpendingPieChart, BudgetCard, SavingsJarCard, BudgetSettings, BottomNav
  - `src/pages/` — CalendarPage, TransactionsPage, InsightsPage, SavingsPage
