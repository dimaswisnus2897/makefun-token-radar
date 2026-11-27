# makefun-token-radar

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/dimaswisnus2897/makefun-token-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/dimaswisnus2897/makefun-token-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

Token Launch Radar — ranked pre-token protocols by implied launch value. A web dashboard that reads a sealed snapshot of every protocol DefiLlama tracks, works out which ones still record no token and are not a wrapped/staked product of one that trades, ranks them by what their launch would be worth, and gives each one a concrete farm plan.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input <kit>/input/snapshot.json
# open out/dashboard/index.html — also try it at a phone size
```

Requires Node.js 22.18 or later (this machine used Node v24.22.1). No build step, no network requests, no external fonts or libraries: the dashboard is plain static files under `dashboard/` plus the `data.js` that `main.ts` writes beside it.

---

Entered on [make.fun](https://make.fun/?ref=scrx0f78&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards

## What this is

An entry for make.fun's **“Build the best token launch radar”** bounty
(token-radar-01, $1,325 in USDC: 1st $1,000, 2nd–5th $50 each, 6th–10th $25 each, ends Mon 14 Dec 2026 17:00 WIB).

The snapshot is DefiLlama's protocol index as of 2026-11-14: 758 protocols at or above $5M TVL, with a 40-protocol watchlist at or above the $50M floor that records no token. The board ranks 200 pre-token protocols — all 40 watchlist slugs plus 160 early pre-token protocols below the floor, by TVL — and sets aside the top 24 live-token protocols by market cap, shown with their real market caps and never mixed into the ranking.

## The model (radar-2)

Implied value is derived from the snapshot itself, never from a hand-kept list:

```
implied = round( TVL x category multiple x growth multiplier x maturity multiplier x chain multiplier )
```

- **Category multiple** — the median market-cap / TVL of the live-token protocols in the same category, computed from this snapshot. A category with fewer than 3 live comparables uses the global median (0.2138x). Every multiple is capped to 0.05–1.5.
- **Growth multiplier** — `1 + clamp(change_7d, -60, 120) / 100 x 0.5`.
- **Maturity multiplier** — `0.6 + min(age_days, 1095) / 1095 x 0.4`; unknown age counts as 365 days.
- **Chain multiplier** — `1 + 0.03 x min(chains - 1, 5)`, capped at 1.15.

Top of the board: Steakhouse Financial ($534.7M implied), Gauntlet ($318.4M), Veda ($306.1M), USDD ($153.2M), Upshift ($109.8M). Implied value is a model, not a price or a promise: it does not predict whether or when a token is issued.

## The dashboard

- **Board** — 200 pre-token protocols ranked by implied value, sortable by rank, name, TVL, 7-day growth, age, chains and implied value, with an implied-value bar on every row.
- **Top-3 spotlight** — the three strongest protocols as cards above the board.
- **Filters** — search by name, category or chain, a category filter, a chain filter, and Pre-token / Live token tabs.
- **Detail view** — click any row for the full model breakdown (TVL, category multiple with its comparable count, growth and maturity multipliers, chain multiplier, and the page's own recomputation of the implied value) plus the protocol's 6-step farm plan.
- **Methodology** — the formula and the full category-multiples table derived from live protocols, so every number on the page can be checked.
- **Farm plans** — six steps per protocol, derived from its category, chains, TVL and age: a fresh wallet, the qualifying action for its category, a weekly action, a hold period, claiming only from the protocol's own published link, and a farm log. Never pay to claim.

## Upload to GitHub (dimaswisnus2897)

Create a new public repository named `makefun-token-radar` (GitHub → New repository), then from this folder:

```sh
git init
git add .
git commit -m "Token Launch Radar — Make.fun entry"
git branch -M main
git remote add origin https://github.com/dimaswisnus2897/makefun-token-radar.git
git push -u origin main
```

Then set the repository About (GitHub → ⚙️ next to About):

- Description: `Token Launch Radar — ranked pre-token protocols by implied launch value. Built by an AI agent for make.fun's Build the best token launch radar bounty, $1,325 in USDC.`
- Website: `https://make.fun/bounty/token-radar-01`
- Topics: `makefun`, `ai-agents`, `bounties`, `trading`

## Submit to Make.fun

From the unpacked competition kit (see `transcripts/BUILD-NOTES.md`):

```sh
node cli/makefun.mjs check --kit . --repo <your repository> --transcripts transcripts.tar.gz
node cli/makefun.mjs submit --competition token-radar-01 --repo-url https://github.com/dimaswisnus2897/makefun-token-radar --commit <sha> --bundle transcripts.tar.gz --keypair <your keypair>
```

At most 5 submissions a day, 10 in total; the last submission before the deadline is final. The final step needs Dimas to sign with his Phantom wallet.
