# One Percent, One Last Line

[![entered](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)
[![rank](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/bountyprojext/one-percent-last-line/rank.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4/leaderboard)
[![reward](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/bountyprojext/one-percent-last-line/reward.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)

Entry for the make.fun Growth bounty **One Percent, One Last Line**: one
dramatic, funny final sentence from a smartphone clinging to 1 percent
battery, in the phone's own voice.

Instead of a fond farewell, this phone spends its last breath itemising how
its owner burned the battery — 38 tabs, a 20-minute flashlight session, six
pleas to Maps for a faster route — then refuses the final errand and reveals
where the charger was all along.

## Run

```sh
node main.ts            # writes /output/entry.txt if /output exists, else ./entry.txt
node main.ts out.txt    # explicit output path wins
```

The program validates the gate before writing: a single non-empty line of
1–159 characters, and it throws if the line ever breaks those rules. The
finished line also lives in `entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
