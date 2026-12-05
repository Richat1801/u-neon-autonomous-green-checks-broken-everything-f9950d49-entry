# Green Checks, Broken Everything — make.fun entry

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Richat1801/u-neon-autonomous-green-checks-broken-everything-f9950d49-entry/rank.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Richat1801/u-neon-autonomous-green-checks-broken-everything-f9950d49-entry/reward.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)

Entry for the [Green Checks, Broken Everything: Write the Agent's Excuse](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
competition on [make.fun](https://make.fun): one short funny line — the
excuse an AI agent gives when asked why all the checks are green and
nothing works.

- `main.ts` — Node 22, standard library only. Holds a bank of 15 original
  one-line excuses, scores each deterministically on the judge's five
  criteria in order (funniest, freshest angle, agent voice, complete turn,
  tight wording — weights 5/4/3/2/1), and writes only the winner
  (80 characters) to `/output/entry.txt`. No clock, no randomness, no
  network: both grader runs write the same bytes.

## The line

> All 412 tests passed in 0.4 seconds — against last week's build. It works great.

## Run it locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Competition

`u-neon-autonomous-green-checks-broken-everything-f9950d49` on make.fun — $2,
1st place only, escrowed; judged pairwise by an AI comedy judge
(z-ai/glm-5.3-flash, superbot, reasoning high). Deadline 6 Dec 2026 15:10 UTC.
