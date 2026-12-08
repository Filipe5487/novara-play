# NOVARA PLAY

**JOGA. EVOLUI. CONQUISTA.**

NOVARA PLAY is a responsive, skill-based gaming platform by NOVARA ANGOLA. The initial experience focuses on free-to-play mini-games, player progression, XP, achievements and leaderboards.

## Stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Supabase Auth and PostgreSQL
- Progressive Web App (planned)

## Getting started
```bash
npm install
cp .env.example .env.local
npm run dev
```

Set these variables in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` — project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — publishable key from Supabase Project Settings → API Keys.
- `NEXT_PUBLIC_SITE_URL` — local URL during development; set this to the deployed website URL before production.

In Supabase Authentication → URL Configuration, add your website origin and the callback URL `/auth/confirm` to the allowed redirect URLs. Email confirmation should be enabled for production.

Never put a Supabase secret/service-role key in browser code or commit it to GitHub. The local `.env.local` file is ignored by Git.

## Supabase database
The initial database migration creates:
- `profiles` — player profile, XP and level (created automatically when a user signs up)
- `games` — available games
- `game_sessions` — game session history
- `point_ledger` — auditable virtual-points history
- `rewards` — virtual rewards catalogue
- `reward_redemptions` — player reward requests

Row Level Security is enabled on all six public tables. Players can read their own profile/history; player-editable profile fields are limited, XP/level cannot be changed by players, and virtual point and reward records are not writable directly from the browser. A database trigger creates each profile after signup. Game and reward catalogues expose only active entries.

## Quiz Master
The first playable game is available at `/games/quiz-master`:
- 10 random questions from a 20-question Portuguese-language question bank.
- Four answer options and a 25-second answer window.
- Server-side answer validation; correct answers are never sent to the browser before submission.
- Each completed game records the score and awards XP and virtual points.
- XP and level updates happen inside the database transaction, not in client code.
- Questions and run state are stored in a non-exposed `private` schema.
- Database RPCs require an authenticated user and verify session ownership.

The two Quiz Master RPCs use narrowly scoped `SECURITY DEFINER` functions because game sessions, profiles and point records are intentionally not writable by players directly. The functions set an empty search path, qualify database objects, verify `auth.uid()`, and are executable only by the authenticated role. The Supabase Security Advisor may report these intentional RPCs for manual review.

## Product principles
- Responsive website for desktop and mobile.
- Free-to-play at launch; no deposits or cash wagering.
- XP and virtual progression are separate from money.
- Real-money prizes, deposits and withdrawals remain disabled until legal, regulatory and financial validation is completed.

## Initial roadmap
1. Responsive landing page and game center.
2. Quiz Master, Speed Challenge and Brain Master.
3. Authentication and player profiles.
4. XP, achievements, leaderboard and game history.
5. Admin dashboard and moderation.
6. PWA support.

A product of NOVARA ANGOLA.
