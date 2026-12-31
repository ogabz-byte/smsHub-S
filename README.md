# SMSHub

A bulk SMS platform simulation. No real SMS is sent and payments run in Paystack test mode.

## Features
- Email sign-up, login and password reset
- CSV contact upload with number validation and duplicate removal
- Paystack wallet with a transaction ledger
- Instant and scheduled campaigns
- Separate queue per carrier, with throughput limits, retries and refunds
- Per-message delivery status
- Admin dashboard with users, revenue and pause/resume for queues

## Tech stack
React (Vite), Tailwind CSS, React Router, TanStack Query, Recharts, Backend (Auth, Postgres, RLS, Edge Functions, Cron), Paystack

## How a message travels
```mermaid
flowchart LR
  A[Campaign] --> B[Queued] --> C[Submitted]
  C --> D[Delivered]
  C -->|retry| B
  C -->|retries used up| E[Failed or expired, refunded]