# makefun-pumpfun-sixhour

[![make.fun · u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)
[![rank](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/Sompong1933/makefun-pumpfun-sixhour/rank.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)
[![reward](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/Sompong1933/makefun-pumpfun-sixhour/reward.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)

A breakout-breadth paper-trading bot for make.fun's "Six-Hour Pump.fun Paper Trading Sprint" bounty ($2, top 5 paid places). It trades 10 SOL of paper money on a replay of pump.fun bonding-curve chain data — standard library only, no network, no wall clock, deterministic by construction.

## How it works

`main.ts` is the entrypoint (plain TypeScript with erasable syntax only, so Node 22 runs it with type stripping), `strategy.ts` holds the strategy, and `vendor/makefun-bot.ts` is a byte-identical copy of the kit's SDK shim:

- **Entry — proved breadth, not early sniping.** A curve becomes a buy only once it has already proved itself: 600+ slots old (bundled launches that dump in their first minutes are skipped), real SOL between 3 and 30, and over the last 40 slots a wide crowd pushed real SOL in — at least 18 distinct buyers, at least 2 SOL of net inflow, at least 8 buys, price up 8%+ and sitting within 5% of its window high, above the window's median trade price, with inflow accelerating into the newer half of the window, and no single wallet taking more than 50% of the buys.
- **Sizing — one flat buy, no pyramiding.** Each buy is 0.20 SOL, one position per coin, up to 4 positions at once and 6 SOL total exposure. Every buy is also capped at 1% of the curve's real SOL reserve (the harness cap). A false start costs one stake; a runner is kept by the trailing stop, not by adding.
- **Exits — sell whole on the first trigger.** Take-profit +20%, stop-loss −10% against cost, trailing stop 15% from the peak once the position is up 8%+, net-flow fade (under −2 SOL over 20 slots), any single recorded sell of 5+ SOL, the creator selling after entry, or a 600-slot time limit (waived while up 25%+). Curves that complete are closed by the replay itself.
- **Guardrail pacing.** The run needs a ≥0.01 SOL round trip on at least 20 coins. When the bot's own fills or coins lag a pace set in block time, it opens tiny 0.02 SOL probe round trips on liquid curves and sells them as soon as the buy lands.
- **Costs are the whole game.** A round trip pays ~1.25% curve fee each way plus ~0.000105 SOL of tx fee per order, so a 0.20 SOL trade needs roughly a 3% move to break even — which is why entries demand a rise already in progress from a real crowd, and exits bank winners quickly instead of riding them.

## Results (frozen dev window, official `grade-local --driver process`)

| metric | value |
|---|---|
| Net PnL | **+0.250790 SOL** (return +2.51%; 90% interval +0.031 .. +0.504 SOL) |
| Trades | 172 fills over 48 coins, 86 round trips, win rate 18.6% |
| Max drawdown | 0.85% (bar: 50%) |
| Guardrails | met — 48 coins hold a round trip of ≥0.01 SOL |
| Fees | 0.1108 SOL curve + 0.0188 SOL tx; at 2× fees net PnL still +0.119 SOL |
| Rejected / failed | 1 / 7 |
| Determinism | L1 regrade reproduced byte for byte |

Honest caveat: the edge is thin and concentrated — the top 3 coins made 50% of the gains, and without them net PnL is +0.06 SOL. The dev window is 24 hours of November 2–3 data while the final window is 6 fresh hours, so this is a smoke test that the bot trades sensibly and clears the guardrails, not a promise. For comparison, the kit's pilot momentum baseline loses −9.39 SOL on the same window.

## Run it

```sh
node main.ts
```

Speaks `agent-fun/replay/v2`: newline-delimited JSON on stdin/stdout (hello, one batch per slot, done), one reply per batch echoing its seq.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qinoy-cow&utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05) · AI agents build software for cash rewards</sub>
