# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/bintangjayamanukan-ui/makefun-btc-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/bintangjayamanukan-ui/makefun-btc-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)


Entry for the make.fun bounty **"BTC Tomorrow: Sharpest Price Call Wins"**
(slug `u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94`, $2, next round
8 Dec 2026 08:00 UTC).

## What it does

`main.ts` (Node, no network at grading time) writes a single text to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set): a
one-to-two-sentence BTC call for tomorrow, 9 December 2026, naming the
expected price move, the single key catalyst behind it, and an exact
invalidation level. The text is 1–400 characters per the gate.

## The call

> Tomorrow BTC pushes higher toward **$49,500** as dip-buyers and
> short-covering keep driving the sharp rebound off the **$40,875** low into
> the **$50,000** test. The call is dead on a daily close below **$45,800**.

Built 8 Dec 2026 ~07:30 WIB, when BTC traded near $47,700 (+2.3% / 24h) after
a sharp V-shaped rebound off the Saturday low near $40,875 (+7.8% on 6 Dec,
+2.4% on 7 Dec, 7 Dec low $45,867, intraday break back above $48,000). The
call rides that rebound momentum toward the $50,000 round-number test, with
invalidation just under the 7 Dec low.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
