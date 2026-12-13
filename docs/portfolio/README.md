# Portfolio captures

`npm run ui:capture:portfolio` photographs the app for the Sunnsteel case study
in the owner's portfolio (`personal-portfolio`, which sits beside this workspace
on the development machine). It writes 1440×900 dark viewport frames to
`screenshots/<slug>.png` and regenerates `manifest.json` (slug, route, roadmap
IDs, capture time, pixel size). It is not part of `npm run verify`; the
[Portfolio capture](../../.github/workflows/portfolio-capture.yml) workflow runs
it on its own (below, "In CI").

The portfolio copies frames from here byte for byte, and its drift check
(`npm run drift:sunnsteel` over there) compares each published image with the
frame of the same slug by git blob id. So commit the frames exactly as the
capture wrote them, and keep slugs stable: renaming one orphans the image the
portfolio built on it.

Targets live in [e2e/portfolio-targets.ts](../../e2e/portfolio-targets.ts).
When a user-facing page ships or visibly changes, add or update its entry in
the same change (see `CLAUDE.md`, "Portfolio screenshots").

## Before every run: re-seed

A capture run cannot be repeatable on its own. The `live-session` targets have
to start a real session, and the API has no way to remove one: discarding sets
it to `ABORTED`, which the schedule and the dashboard render as "Ended early".
Every run therefore changes the data the next run photographs.

Re-seeding is what makes two runs identical. The reset deletes every session
on the seeded routines, residue included, and rebuilds the history relative to
the day it runs, which also keeps the current week populated. A seed left from
an earlier day is why the dashboard once read 0/4 weekly workouts, 0/7 active
days and a 0-day streak.

```bash
cd ../sunnsteel-backend && npm run db:teardown:portfolio && npm run db:seed:portfolio
```

**The seed's owner is the account the capture signs in with.** The backend's
`OWNER_EMAIL` (`prisma/portfolio-seed.constants.ts`) defaults to
`eze.olivero96@outlook.com`, the account the local stack signs in with and the
one `npm run ui:login` saves. Until 2026-11-24 it defaulted to an old Gmail
row that nobody can sign in with, so a seed run without `SEED_OWNER_EMAIL`
filled an account the capture never photographs. `SEED_OWNER_EMAIL` still
overrides it; if you sign in as anyone else, seed that account the same way.
The owner's display name is real data, not scrubbed like the email: it shows
on the `dashboard` frame (the masthead greets the member by name), so check it
reads as it should be published.

The capture enforces it: `assertSeedNewerThanLastCapture` in
[e2e/preconditions.ts](../../e2e/preconditions.ts) refuses to start when the
backend's `prisma/.portfolio-seed-manifest.json` is older than the newest frame
in `manifest.json`. `UI_SKIP_SEED_CHECK=1` overrides it.

**Watch the seed's output: it takes several minutes and it can fail late.** The
reset runs first, so a failure after it leaves the account with no portfolio
data at all. On 2026-09-16 the analytics replay overran Prisma's 60-second
interactive-transaction limit against the hosted database and did exactly
that. The batch size and transaction budget are now tunable
(`SEED_REPLAY_BATCH`, `SEED_TX_TIMEOUT_MS`, `SEED_TX_MAX_WAIT_MS` in the
backend's `prisma/portfolio-seed.analytics.ts`), with defaults chosen for the
hosted link. A successful run ends with `Verification passed.` and rewrites the
seed manifest; check for both before capturing. Budget about fifteen minutes
against the hosted database (measured 2026-09-16), most of it the analytics
replay.

The seed picks the active routine's training days around the day it runs,
reaching backwards so the current week already has completed sessions in it
(`activeTrainingDows` in the backend's `prisma/seed-portfolio.ts`). Run it on a
Monday and the dashboard's weekly counters still read zero, because the week
genuinely has nothing behind it yet. That is the one day to avoid for a cover
shot.

## Run

The same prerequisites as `npm run ui:regression`: the local PostgreSQL server,
the backend and the dev server running, and a saved sign-in.

```bash
npm run ui:login
```

```bash
npm run ui:capture:portfolio
```

The run refuses to start while a workout session is open, which is what keeps
the Resume banner out of every frame ([e2e/preconditions.ts](../../e2e/preconditions.ts)).
Each capture ([e2e/portfolio.spec.ts](../../e2e/portfolio.spec.ts)) hides the
Next.js dev overlay, takes the shot with animations disabled, and replaces the
owner's email with `eze@sunnsteel.app` through a MutationObserver, because
React re-renders restore the text. A target fails if the email is still
anywhere in the page's HTML or in a form field.

## Frames that need a setup step

- **`training-review`** shows Progress › Workouts scrolled to the Training
  review: the question picker, its three questions and the month's quota line.
  `progress-workouts` keeps the top of the same tab, the Consistency calendar.
  The review needs a Pro account with reviews left this month; one with none
  left shows the quota notice instead and fails `ready`.
- **`plans`** hides the "Test mode" line. A local backend runs Mercado Pago in
  its sandbox (`MERCADO_PAGO_SANDBOX=true`; a local stack never runs live), so
  `GET /billing/me` answers `checkout.testMode: true` and the page says no
  money is charged. Production runs live and never shows it. The setup step
  (`withoutSandboxNotice`) answers that one read with `testMode: false` and
  every other field as the server sent it, then reloads. Nothing is pressed
  and nothing is bought. Do not turn the local backend live to get this frame:
  live mode charges real money.

## Check every frame

Each target declares a `ready` list: text that must be visible before the shot
is taken. It is what stops a frame being a loading skeleton, an empty state or
the wrong record. It is a floor, not a guarantee, so open each PNG anyway. The
2026-09-16 run passed `achievements` while capturing nothing but its skeleton,
and an earlier run passed `routine-builder` and `routine-detail` while pointed
at a stray empty routine; both predate the check.

## Target order and setup steps

Order in `portfolio-targets.ts` is deliberate. The `live-session` targets run
last, because the scratch session each one starts leaves an "Ended early" row
behind and puts a Resume banner on every other protected page. Anything that
must show a clean week, such as `schedule-week`, has to run before them.

A setup step may open a wizard step or start a scratch session and log sets.
It **never presses Finish**: finishing runs the progression engine and
rewrites the next session's prescriptions. It discards the scratch session
afterwards.

The cleanup always discards, even when unticking the logged sets fails, so a
failed target cannot leave a session in progress. It first waits for any open
menu to close: `live-session-set-kinds` photographs the set's kind menu open,
and while a menu is open the rest of the page is hidden from the accessibility
tree, so every set read as missing. That is why the target timed out on
2026-11-24 and left its session running.

Starting a session can still land on a page that does not route into it, so
the live-session setup recovers through `/workouts`, which replaces itself with
the live session. The race behind that was fixed in `7f5dbf7` (2026-09-16); the
recovery stays as a guard.

## In CI

[portfolio-capture.yml](../../.github/workflows/portfolio-capture.yml) takes
the frames with no one at the keyboard, so the portfolio follows the product
without a capture session:

- **When.** Every day at 09:00 UTC (06:00 in Buenos Aires), but never on a
  Monday there (the seed's week would be empty), and only when something
  outside `docs/`, `.github/`, `scripts/` and Markdown changed since the last
  commit that touched `screenshots/`. By hand from the Actions tab, with
  `refresh: changed` (the default) or `all`. While a `portfolio-capture/` PR is
  open, runs are skipped.
- **The stack and the account.** The same stack as `e2e.yml`, built in the job.
  The account is the local test account recreated there: `e2e-sweep@sunnsteel.test`
  as Sam Rivera, with the local handle, Buenos Aires time, moderator and Pro,
  then `db:seed:portfolio` for the day (the run fails unless it ends with
  `Verification passed.`). The email is scrubbed to `eze@sunnsteel.app` as in a
  local run.
- **Review, not churn.** Every capture changes dates, times and counts, so
  publishing every frame would churn every image in the portfolio. Claude Code
  looks at each changed frame beside the committed one
  ([portfolio-frames-review.md](../../.github/prompts/portfolio-frames-review.md))
  and decides `update` (a real change), `keep` (only what a new day changes) or
  `reject` (skeleton, empty state, banner, a real email, the wrong record).
  [portfolio-apply-review.mjs](../../scripts/portfolio-apply-review.mjs) puts
  the committed bytes and manifest entry back for every frame not updated. With
  `refresh: all`, every sound frame is updated. A target that fails writes no
  frame, so its committed one stays; the run summary lists the failures and
  every decision.
- **Publishing.** The updated frames go up as a PR from
  `portfolio-capture/<date>-<run>`, opened as the owner with
  `PORTFOLIO_PR_TOKEN`. The job waits for the PR's own `e2e`, which `main`
  requires, squash-merges, then sends the portfolio `sunnsteel-shipped` so
  its sync copies the frames and rewrites their alt text. It has to be the
  owner's token: GitHub holds the workflows of a PR opened with
  `GITHUB_TOKEN` for approval, and an `e2e` the job starts itself on the
  branch does not count for `main`, on a merge or on a push of that commit
  (PRs 31 and 32, 2026-12-13). Without the token, or when `e2e` fails, the
  PR stays open for the owner, and no run captures while one is open. **Only a run on `main` publishes**: started by
  hand on another branch (to try a change to the workflow), the run stops after
  the review, since a PR from there would carry that branch's commits into
  `main`. A branch run may also name a backend branch (`backend_ref`, to try
  a seed change before it ships); a run on `main` always uses the backend's
  `main`.
- **What every run keeps.** The frames that came out different, old and new,
  with the review list and the decisions, as the run's `portfolio-frames`
  artifact for seven days: the way to check a run that published nothing, and
  the frames a run kept back. For a target that never became ready it also
  holds `failures/<slug>.png` (the whole page) and `<slug>.txt` (its text):
  the error names only the text that was missing.
- **The CI account.** Created by the run, so the workflow dates it back eight
  months: its profile read "Joined 4 minutes ago" over three months of
  history, and marks onboarding as offered: a new account's first visit to
  the dashboard opens `/welcome`, so `dashboard` was never ready on this
  stack. A toast is never photographed: the capture waits for the toast
  region to empty before every shot (a fresh account's first heavy set is a
  "New weight record").
- **Setup the owner does once.** Secret `CLAUDE_CODE_OAUTH_TOKEN` (`claude
  setup-token`; without it nothing runs). Secret `PORTFOLIO_DISPATCH_TOKEN`
  (optional): a fine-grained token on `ezee969/personal-portfolio` with
  "Contents: read and write"; without it the portfolio's weekly run picks the
  frames up. Secret `PORTFOLIO_PR_TOKEN`: a fine-grained token on this
  repository with "Contents" and "Pull requests" read and write, which opens
  and merges the frames' PR; it expires, and renewing it is a new token in
  the same secret. And "Allow GitHub Actions to create and approve pull
  requests" under Settings → Actions → General, for the PR a run without the
  token leaves.

What it cannot photograph: targets that need a live model call or a real
payment provider (the job has no Anthropic key and no Mercado Pago token) fail
and keep their committed frames until a local run retakes them.

## Manual fallback

If the command cannot run (for example through the Playwright MCP instead):

1. Load the seed as above, and make sure no workout session is open.
2. The owner signs in. An agent never enters the credentials.
3. Dark theme, 1440×900 viewport, viewport-only shots.
4. Before each shot, hide `nextjs-portal` and the dev indicators, hide
   scrollbars (the command does nothing for them; headless viewport shots have
   shown none so far),
   and replace the owner's email with `eze@sunnsteel.app` under a running
   MutationObserver.
5. A scratch session is fine for a live-session shot. Never press Finish, and
   delete the session afterwards.
6. Check every shot for the real email and for transient banners such as
   "Active workout session in progress".
