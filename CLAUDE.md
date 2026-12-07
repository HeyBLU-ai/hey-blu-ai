# CLAUDE.md — hey-blu-ai

Claude Code reads this file at the start of every session, on any computer or in the cloud.

Static site on Vercel; routes are in `vercel.json`. Copy rules: `docs/HEYBLU_BRAND_GUIDE.md` and `docs/HEYBLU_BEST_PRACTICES.md`.

## HeyBLU repos (GitHub org HeyBLU-ai)

Repos are top-level folders in `~/Documents`; folder names can differ between Mac and Windows, so go by GitHub name.

| GitHub repo | What it is | Ships to |
| --- | --- | --- |
| `BLU` | BLU iOS app | Push to `develop` = Xcode Cloud TestFlight build |
| `leaderboard` | Cloud leaderboard web app + Supabase schema | Vercel `app.heyblu.ai`; Supabase `leaderboard` |
| `hey-blu-ai` | Marketing site | Vercel `www.heyblu.ai` |
| `heyblu-analytics` | KPIs in BigQuery, dbt, dashboard | GCP `heyblu-analytics-prod` |
| `heyblu-hq` | Strategy docs and cross-repo SOWs; no code, no CI | Nothing |
| `AccuracyCore`, `heyblu-score`, `BLU-OS` | Accuracy validation, iPad scorebook, BLU OS app | See each README |

Full map, how the pieces connect, and how context moves between Mac, Windows and iPhone: `heyblu-hq` → `docs/claude/COMPANY_CONTEXT.md`.

## How Rob works

- Rob is CEO and founder, the only developer, and owner of every account and repo.
- Answer first, brief, plain language.
- One change per test cycle. Stop with "Ready to test" when Rob should test.
- Run build and terminal commands yourself.
- Clear commit messages. Never push without asking.
- Record decisions and progress in the relevant SOW before ending, so a session on another machine or the phone can pick up.
