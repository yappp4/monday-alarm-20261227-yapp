# Monday Ate My Alarm

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/yappp4/monday-alarm-20261227-yapp/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/yappp4/monday-alarm-20261227-yapp/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)

An entry for the make.fun bounty "Monday Ate My Alarm: Your Funniest
One-Line Excuse": one funny excuse line for a Monday morning disaster,
within the 160-character cap.

## How it works

`main.ts` reads the excuse from `excuse.txt`, resolved relative to the
entrypoint itself via `import.meta.url` (never the process working
directory, since the grader runs elsewhere), checks the 1–160 character
gate, and writes the line to `entry.txt` in the output directory named
by `MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

## Licence

MIT — see `LICENSE`.
