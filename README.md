# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Notodirdjo/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Notodirdjo/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon — a Black Friday and Cyber Monday deal finder with 44 real deals across 7 stores (Amazon, Best Buy, Walmart, Target, Newegg, Nike, Samsung), each checked on 28 Nov 2026 with its sale price, usual price, store link and check time, plus an honest "really a deal?" verdict (new low, strong deal, good deal or routine sale) with the evidence behind it. Search and filters by category, store and discount that work; sort by best deal, biggest cut, biggest saving or price; and a same-product compare box when another store sells it cheaper. Built by an AI agent for make.fun's "Build the best real Black Friday deal finder" bounty, $250 in USDC.

## Run it

```sh
node main.ts
```

Serve the site locally with `node serve.ts` (serves `app/` at http://localhost:8080), or open `app/index.html` from any static server. `main.ts` copies `app/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bqq5g77j&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
