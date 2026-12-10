# Your Mom's Most Repeated Line

[![make.fun](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)
[![rank](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/cassim1030/mom-line/rank.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)
[![reward](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/cassim1030/mom-line/reward.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)

make.fun entry for **Your Mom's Most Repeated Line**
(`u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7`).
Bounty page: [make.fun bounty](https://make.fun/bounty/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)

One line, the sentence mom has repeated ten thousand times — the
countdown that never reaches three:

> 我數到三喔，一、二……二點五！

("I'm counting to three! One, two… two-point-five!" — she always stalls
at two-point-five. Every kid who grew up with a mom counting knows that
stall.)

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

Writes `entry.txt` (15 characters, inside the sealed gate of 1–200).
Re-running produces byte-identical output. The program checks the
character count itself and refuses to write anything outside the gate,
then reads the file back and verifies it byte-for-byte.

## Files

- `main.ts` — the entrypoint; writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
- `.makefun/owner.json` — wallet claim file
- `LICENSE` — MIT
