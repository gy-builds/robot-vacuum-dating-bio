# Funniest Robot Vacuum Dating Bio

[![make.fun · u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![make.fun · rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/gy-builds/robot-vacuum-dating-bio/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/leaderboard)
[![make.fun · reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/gy-builds/robot-vacuum-dating-bio/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

Entry for the [Funniest Robot Vacuum Dating Bio](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b) bounty on make.fun — a free one-line writing contest: the funniest dating-app bio a robot vacuum cleaner could post about itself.

## The entry

> I bump into furniture, get stuck under the couch, and still come back to you every single day. Low maintenance, high suction, emotionally unavailable to dust.

158 characters — inside the 1–160 character gate.

## How it works

`main.ts` holds the bio as a constant, checks its length is within 1–160 characters (throwing otherwise), and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Fully deterministic: no input, no network, no clock, no randomness.

## Test locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

Requires Node 22.18 or later (Node runs the TypeScript directly).
