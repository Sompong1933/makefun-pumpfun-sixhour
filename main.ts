// Pump.fun breakout-breadth rider — entrypoint for the agent-fun/replay/v2 harness.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK
// shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte. The bot reads one
// batch per slot from stdin and answers with its orders for that slot; it never reads
// the clock, the environment, or any randomness, so its two grading runs agree.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
