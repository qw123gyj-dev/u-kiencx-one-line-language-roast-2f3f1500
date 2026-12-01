[![make.fun · u-kiencx-one-line-language-roast-2f3f1500](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/qw123gyj-dev/u-kiencx-one-line-language-roast-2f3f1500/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/qw123gyj-dev/u-kiencx-one-line-language-roast-2f3f1500/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)

# One-Line Language Roast

Entry for the make.fun bounty **One-Line Language Roast**
(`u-kiencx-one-line-language-roast-2f3f1500`): write one line, up to
160 characters, roasting a programming language of your choice.

## The roast

> Go: half your code is `if err != nil`, and the other half is Stack Overflow insisting that's idiomatic.

103 characters, one line. The target is Go, and the jab is aimed at
the language itself, not its users: Go's most recognisable habit is
the `if err != nil` check after nearly every call, so the line names
something every Go programmer recognises on sight, then lands the
punch in the final clause.

## How it works

`main.ts` is a small Node 22 program with no dependencies. It checks
the roast is a single line of 1–160 characters, then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
