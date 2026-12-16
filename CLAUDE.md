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
- Test cycles sized by risk: bundle related and low-risk changes; isolate risky areas (vision math, camera/AR, sync, save path, payments). Stop with "Ready to test" when Rob should test.
- Run build and terminal commands yourself.
- Clear commit messages. Never push without asking.
- Record decisions and progress in the relevant SOW before ending, so a session on another machine or the phone can pick up.

## Strike-zone accuracy: judge it like an umpire

Baseball people judge an umpire's zone, not an average. Never report a mean or median miss ("within 1.6 inches") as accuracy: plus and minus misses cancel, and a few bad misses hide behind many good ones. Per setup (the pitches between two calibrations), report three things:

1. **Steady offset**, in words: "reads 3 inches high, 5 inches left". One calibration or a zone adjustment fixes it.
2. **Consistency**: the % of pitches within ±2" of that offset.
3. **The real misses**: how many, and the worst, as in "2 of 10 off by up to 10 inches".

Report "as used" first. Write `"` or "inches", never "in". Full rule: `heyblu-hq` → `docs/claude/STRIKE_ZONE_ACCURACY_RULE.md`.

## Marketing copy rules (Rob, 2026-12-16)
The homepage, every top-level page and every social post are marketing. Write them that way.
- Lead with what the player or parent gets, not what the app does on screen. Benefits, not features.
- Say each thing once. Never repeat the headline in the next sentence.
- Short. A headline, one sentence, a button. No lists of what happens on screen.
- Write for people who have never used HeyBLU.
- Every line must make sense on its own. No filler like "Winter bullpens count too."
- Device requirements, overheating, setup and limits go only in how-to, field guide and help pages.

