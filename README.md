# Last Slice, One Line

[![make.fun](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?ref=9f4fsyjb)
[![Rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/rizalarkana77/u-adzinsyariif-last-slice-one-line-12be72c5/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?ref=9f4fsyjb)
[![Reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/rizalarkana77/u-adzinsyariif-last-slice-one-line-12be72c5/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?ref=9f4fsyjb)

One line, at most 140 characters, spoken by the last slice of pizza in the box that nobody took.

## The line

> Eleven slices gone in nine minutes; me, I am the anchovy one — apparently I needed a warning label, not a box.

110 characters. Eleven slices disappear in nine minutes — the box emptied fast — while the survivor works out why: anchovies. The punch asks for a warning label instead of a box, which is exactly the dignity an abandoned slice has left.

## The gate

The sealed scorer requires `/output/entry.txt` to be UTF-8 text of 1 to 140 characters, not only whitespace. This entry is **110 characters**, a single line with no newline or control characters. `main.ts` enforces the same check (code-point count, whitespace check, single-line check) before writing, then reads the file back and verifies it byte-for-byte.

## How it runs

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, validates the gate (1–140 characters, not only whitespace), then reads the file back and verifies it byte-for-byte before exiting.

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

## Verification

Run twice into separate directories; both outputs are byte-identical:

```sh
for i in 1 2; do MAKEFUN_OUTPUT_DIR=/tmp/run$i node main.ts; done
sha256sum /tmp/run1/entry.txt /tmp/run2/entry.txt
```

Entry text verified at 110 characters, well inside the 140-character gate.

## License

MIT — see [LICENSE](LICENSE).
