# Build notes — Token Launch Radar (Make.fun entry)

This file is a build summary written by the agent that built this entry. It is
NOT a transcript bundle and must not be passed off as one. A real submission
needs the transcript bundle the kit's CLI makes
(`node cli/makefun.mjs bundle`, run from inside the unpacked kit) from the
recorded sessions that built the entry — the top-level agent's session and
every subagent session it started. This subagent's own session log lives on
the machine that ran it; the parent agent must bundle it before submitting.

## What was built, and when

- Built: Fri 2026-11-27 (WIB), in one session, for Dimas Wisnu Saputra
  (GitHub: dimaswisnus2897, Make.fun account @dimas-wisnu-saputra, Phantom
  wallet linked).
- Bounty: "Build the best token launch radar" (token-radar-01), $1,325 total
  (1st $1,000, 2nd-5th $50 each, 6th-10th $25 each), ends Mon 14 Dec 2026
  10:00 UTC (17:00 WIB).
- Builder: a Muse Spark subagent, running on this VM with Node v24.22.1.
- Kit: already downloaded at
  `kit-work/token-radar-01-kit/` (kit format agent-fun/kit/v1, competition
  token-radar-01, bundle sha256
  `ea1c9dccab78e6846655e81b921a79465c7267677ea2e0908624ddbc8a012d43`,
  harness `harness@3515402152fd7039393e0c7666b305049c64c4c938074e11d22d8774b7c2baa6`).
  The kit was NOT re-downloaded. Snapshot: DefiLlama protocols, fetched
  2026-11-14T01:18:33Z, as_of 2026-11-14, 758 protocols >= $5M TVL, floor
  $50,000,000, watchlist 40 slugs.

## Files the agent wrote in this session

- `lib/model.ts` — model radar-2 (see below). sha256
  `6c3059472424b6ce973d214fe69e3350d0f997d864b252fc681b8583eb0b8f56`.
- `dashboard/app.js` — dashboard logic: spotlight, search + category + chain
  filters, Pre-token / Live token tabs, sortable table, detail dialog with
  model breakdown and farm plan, comparables table. sha256
  `c326a6dcb31817269724fb90c0da6f544c85ba575dca83f3bf9b3cc07d5e7295`.
- `dashboard/app.css` — original theme, system fonts only, responsive to
  phone width. sha256
  `3c4d8280861a039213647a4e650d92a2825ec7acfd5dc66d7fca7b9956ddee5d`.
- `screenshots/1-board.png` (133,345 bytes, 1280x800), `2-detail.png`
  (177,519 bytes, 1280x800), `3-filtered.png` (127,882 bytes, 1280x800) —
  real renders of this dashboard in headless Chromium, not starter images.
  1-board: full board. 2-detail: detail dialog for rank #1
  (steakhouse-financial). 3-filtered: category filter Lending (13 rows).
- `LICENSE` — MIT, Copyright (c) 2026 Dimas Wisnu Saputra.
- `README.md` — badges for token-radar-01, run instructions, model,
  dashboard description, GitHub upload steps for the new repo
  `makefun-token-radar`, submit commands. Referral footer link is
  `https://make.fun/?ref=scrx0f78` (Dimas's code, not a placeholder).
- `.gitignore` — excludes `kit-work/`, `out/`, `out2/` from the repo upload.
- `out/` and `out2/` — two independent `main.ts` runs (build outputs kept
  for the determinism check; excluded from the repo by .gitignore).

## Files taken from the kit, unchanged

- `vendor/makefun-board.ts` — kit copy, sha256
  `9ca51b6e5cd84fe46cb0efa61e2ea99365a1fb0e21f2b75e6007f977f0dc326e`,
  identical to the kit's `kit.json` entry.
- `main.ts` — kit starter entrypoint, unchanged, sha256
  `0a730989ddf5f3b98c9bf1956abb40ff1cdd70e465611568ad9be15b0db0c531`.
- `dashboard/index.html` — kit starter page shell, unchanged, sha256
  `90102a0b03f297781c5875cb72b1e56375c7e5cb40c045fbd2b55b48f8955806`.

Nothing was copied from any other entry, site, or public solution. The starter
site was read only to learn the required layout; the starter model, page and
screenshots were replaced, not reused.

## The model (radar-2)

```
implied = round( TVL x category multiple x growth multiplier x maturity multiplier x chain multiplier )
```

- Category multiple: median market-cap / TVL of the live-token protocols in
  the same category, computed from this snapshot (live = mcap_usd > 0).
  A category with fewer than 3 live comparables uses the global median
  (0.2138x). Every multiple is capped to 0.05..1.5.
- Growth multiplier: `1 + clamp(change_7d, -60, 120) / 100 x 0.5`.
- Maturity multiplier: `0.6 + min(age_days, 1095) / 1095 x 0.4`; unknown age
  counts as 365 days.
- Chain multiplier: `1 + 0.03 x min(chains - 1, 5)`, capped at 1.15.
- No protocol name is special-cased; the same function scores every row.
  Farm plans are derived from category, chains, TVL and age (qualifying
  action varied by category, weekly action varied by category, capital
  $50/$100/$150/$250 by TVL, hold 30/45/60 days by age), with the safety
  steps: fresh wallet with seed offline, claim only from the protocol's own
  published link, never pay to claim.

### Top 5 ranked protocols

| Rank | Protocol | Category | TVL | Implied value |
| --- | --- | --- | --- | --- |
| 1 | Steakhouse Financial | Risk Curators | $2,753,981,495 | $534,655,212 |
| 2 | Gauntlet | Risk Curators | $1,577,685,462 | $318,427,676 |
| 3 | Veda | Onchain Capital Allocator | $1,563,415,482 | $306,144,871 |
| 4 | USDD | CDP | $1,055,793,606 | $153,238,069 |
| 5 | Upshift | Onchain Capital Allocator | $499,083,733 | $109,834,336 |

### Category multiples derived from live protocols (median FDV/TVL)

| Category | Live n | Median | Used |
| --- | --- | --- | --- |
| AI Agents | 2 | 0.6047 | 0.2138 (global fallback) |
| Basis Trading | 7 | 0.6544 | 0.6544 |
| Bridge | 6 | 0.5567 | 0.5567 |
| CDP | 3 | 0.1687 | 0.1687 |
| CEX | 9 | 0.0748 | 0.0748 |
| Canonical Bridge | 8 | 0.7464 | 0.7464 |
| Chain | 1 | 3.0264 | 0.2138 (global fallback) |
| Collateral Management | 1 | 12.1602 | 0.2138 (global fallback) |
| Cross Chain Bridge | 4 | 1.2205 | 1.2205 |
| DOR | 1 | 0.0898 | 0.2138 (global fallback) |
| Decentralized AI | 1 | 2.0604 | 0.2138 (global fallback) |
| Derivatives | 2 | 2.1619 | 0.2138 (global fallback) |
| Dexs | 11 | 0.3424 | 0.3424 |
| Dual-Token Stablecoin | 1 | 0.0316 | 0.2138 (global fallback) |
| Indexes | 3 | 0.1477 | 0.1477 |
| Launchpad | 1 | 0.1306 | 0.2138 (global fallback) |
| Lending | 15 | 0.1324 | 0.1324 |
| Leveraged Farming | 1 | 0.1725 | 0.2138 (global fallback) |
| Liquid Restaking | 2 | 0.1828 | 0.2138 (global fallback) |
| Liquid Staking | 9 | 0.0406 | 0.05 (capped at floor) |
| Liquidity Manager | 1 | 0.015 | 0.2138 (global fallback) |
| NFT Marketplace | 1 | 2.0017 | 0.2138 (global fallback) |
| Onchain Capital Allocator | 2 | 0.0125 | 0.2138 (global fallback) |
| Options | 1 | 1.5145 | 0.2138 (global fallback) |
| Payments | 2 | 0.1813 | 0.2138 (global fallback) |
| Prediction Market | 1 | 400.2045 | 0.2138 (global fallback) |
| Privacy | 3 | 0.9691 | 0.9691 |
| RWA | 9 | 0.2748 | 0.2748 |
| Restaking | 2 | 0.0246 | 0.2138 (global fallback) |
| Risk Curators | 1 | 2.9747 | 0.2138 (global fallback) |
| Staking Pool | 2 | 0.0018 | 0.2138 (global fallback) |
| Token Locker | 2 | 9.5204 | 0.2138 (global fallback) |
| Yield | 9 | 0.1914 | 0.1914 |
| Yield Aggregator | 4 | 0.151 | 0.151 |

Global median across 128 live protocols with mcap > 0: 0.2138x. (15 live
protocols record mcap_usd 0 and are excluded from the comparable set.)

## Verification performed in this session

- `main.ts` run twice to two different out dirs (`out/`, `out2/`):
  `board.json`, `data.js` and `dossier.json` byte-identical across runs
  (board sha256 `81a521c74322687858cf0e9cc37182d92653a9814e5fd2525ca3144664c498b9`,
  dossier sha256 `d76c9c062907d050f10bc40e3fef975b6c495b15f437bd5b5abee3e034535731`).
  Both runs: "758 protocols, 40 on the watchlist, 200 rows scored (160 early,
  24 live set aside)".
- Board checks (all passed): 200 rows; all 40 watchlist slugs present; ranks
  exactly 1..200; sorted by implied value descending; all implied > 0;
  200 distinct implied values; every row has exactly 6 farm steps, each
  20..600 characters (observed range 118..175); slugs unique and all in the
  snapshot; `data.js` rows match `board.json` implied values.
- Dossier checks (all passed): schema `makefun/dossier/v1`; 3 images;
  dossier text 37,103 bytes (cap 65,536, nothing cut); dossier total
  623,183 bytes (cap 1.5 MiB); rebuilding with `buildDossier` from `out/`
  reproduces `dossier.json` byte for byte.
- Dashboard source: index.html 448 + app.css 7,203 + app.js 29,189 =
  36,840 bytes total, under the 65,536-byte dossier text cap.
- No external references in `dashboard/`: grep for `http://`, `https://`,
  `//cdn`, `@import`, `url(` found none.
- Screenshots: all three are real PNG renders of this dashboard at
  1280x800 (long side <= 1440, short side >= 800, each <= 512 KiB).
  Visually inspected: board, detail dialog for rank #1, Lending filter
  (13 rows). Phone-width render (390x844) also checked: layout stacks and
  stays readable.
- Dashboard farm-plan parity: the page's farm steps were compared against
  `board.json` for 5 protocols across categories (Dexs, Lending, Bridge,
  Insurance, Indexes) via headless-Chromium DOM dumps — all matched, and
  the detail dialog's recomputed implied value matched `board.json` for
  every checked row.
- One bug found and fixed during the build: the first draft of
  `parseSnapshot` dropped the `mcap_usd` field, which made every protocol
  look live (board of only 40 rows, NaN implied values). Fixed by restoring
  the field; the board then scored 200 rows with no NaN.

## What is NOT done

- NOT pushed to GitHub. No repo was created. Dimas must create the new
  public repo `makefun-token-radar` under dimaswisnus2897 on his phone and
  upload this package (see README.md; `.gitignore` keeps `kit-work/`,
  `out/` and `out2/` out of the upload).
- NOT submitted to Make.fun. Submission needs the transcript bundle
  (parent agent must make it from the recorded sessions) and Dimas signing
  with his Phantom wallet. Deadline: Mon 14 Dec 2026 17:00 WIB.
- The household-budget entry and its transcripts were not touched.
