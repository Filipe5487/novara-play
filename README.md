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

The game RPCs use narrowly scoped `SECURITY DEFINER` functions because game sessions, profiles and point records are intentionally not writable by players directly. The functions set an empty search path, qualify database objects, verify `auth.uid()`, and game RPCs are executable only by the authenticated role. The leaderboard RPC is intentionally public and returns only ranking fields. Review the Supabase Security Advisor findings for these intentional API functions before production launch.

## Brain Master
- Brain Master is available at `/games/brain-master`.
- 10 randomized number-pattern challenges with a 15-second answer window.
- Correct answers and hints are stored in the non-exposed `private` schema and revealed only after submission.
- The database validates answers, checks the timer and session ownership, then awards XP and virtual points atomically.
- The game RPCs are executable only by authenticated users.

## Speed Challenge and global leaderboard
- Speed Challenge is available at `/games/speed-challenge`.
- 10 randomly generated arithmetic rounds (addition, subtraction and multiplication), with an 8-second answer window.
- Arithmetic answers are stored in the private schema and validated by the database; the client never receives future answers.
- Completed sessions award XP and virtual points server-side.
- The global leaderboard is available at `/ranking` and reads a limited public projection of player display name, username, XP, level and completed game count.
- The leaderboard RPC is intentionally callable without signing in; it returns only those public ranking fields. The two Speed Challenge game RPCs require an authenticated user and verify ownership of each session.

## Founder administration and financial records
- The private founder panel is available at `/admin`.
- The first authenticated founder account must be explicitly allowlisted in `private.admin_users` using the user's Auth UUID in the Supabase SQL Editor. The admin page displays the exact one-time SQL statement for the currently signed-in account if access has not been granted.
- The panel uses server-validated RPC functions. Finance records are stored in the non-exposed `private.finance_entries` table; browser roles have no direct table privileges.
- Only allowlisted administrators can read the overview or create financial entries. The overview separates confirmed income, confirmed expenses, pending movements, operating result, registered players and activity.
- Financial entries are manual internal records in AOA/Kz. This is not certified invoicing, a bank ledger, a payment gateway or an automated revenue feed.
- Advertising, sponsorships, Premium subscriptions and digital purchases are future business lines and are not active revenue until implemented and actually sold.
- Operating result is not net profit or founder cash available: taxes, fees, founder compensation and any unrecorded operating costs must still be considered.
- No deposits, cash withdrawals, paid tournaments or cash prizes are enabled in this version.

## Sponsorship and advertising management
- Private commercial workspace: `/admin/monetization`.
- Register sponsor prospects and their contact information, then create campaigns with placement type, contract value, dates and commercial status.
- Campaign contract values are kept separate from received income.
- For approved campaigns, an administrator can record partial or full payments by bank transfer, Multicaixa Express, cash or another method.
- Each recorded payment is written atomically to the private sponsorship-payment ledger and to `private.finance_entries` as confirmed income. The dashboard shows paid-to-date, outstanding balance and payment history.
- The payment RPC checks the founder/admin allowlist, campaign state and contract balance. The browser has no direct access to the private payment table.
- Payment records are manual confirmations by an administrator; this is not a bank reconciliation or payment-provider integration.

## Public commercial partnerships
- Public company-facing page: `/parcerias`, linked from the home page navigation and footer.
- Prospective partners can submit company name, contact, email, phone, interest type and a short proposal.
- Requests are stored in `public.sponsor_leads`. RLS permits anonymous/authenticated INSERT only; browser roles cannot SELECT the table.
- Founder workspace: `/admin/leads`. The page reads and updates leads only through allowlist-checked RPC functions; anonymous execution is revoked.
- Lead statuses: new, contacted, qualified, closed and spam.
- The form is an enquiry intake, not a signed sponsorship agreement or a guarantee of advertising inventory, audience reach or campaign results.

## Business model and founder revenue
NOVARA PLAY is intended to become a commercial product of NOVARA ANGOLA. The founder's future revenue is expected to come from platform income after operating costs and taxes, and any owner compensation or profit distribution must follow the company's legal and accounting structure. Potential revenue streams include sponsored challenges and brand placements, advertising, optional Premium subscriptions, cosmetic digital purchases and commercial partnerships. These features are planned, not currently active or generating revenue. Any paid feature, advertising arrangement or prize mechanism will be introduced only after applicable legal, regulatory, payment-provider and consumer-protection requirements are validated.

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
5. Admin dashboard, sponsorships, financial reporting, monetization controls and moderation.
6. PWA support.

A product of NOVARA ANGOLA.
