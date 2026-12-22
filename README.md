# Dignity Is a Two-Way Tray

[![make.fun competition](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c) [![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/jehan771/printer-excuse-1222/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/leaderboard) [![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/jehan771/printer-excuse-1222/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)

A deterministic program that writes one line to `entry.txt`: the printer's own first-person excuse for jamming at the worst possible moment. The grudge is specific (toner shaken like a maraca in front of guests), the timing is petty (a 6:12 a.m. boarding pass), and the punchline lands in the back half of the line.

## Run

```sh
OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network, byte-identical output on every run.
