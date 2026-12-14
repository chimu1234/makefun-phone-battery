# At 3%, the Flashlight Verdict

[![make.fun · u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/chimu1234/makefun-phone-battery/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/chimu1234/makefun-phone-battery/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

Entry for [What Your Phone Battery Really Thinks of You](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1) on make.fun: one line, 25 words or fewer, in the voice of a phone battery down to its last 3%, delivering a brutally honest verdict on its owner's life choices.

## The line

> At 3%, you used me as a flashlight at 1 a.m. to find the charger you still didn't plug in.

The idea: one specific, recognisable moment does all the work. The dying battery spent its last light helping its owner find the one thing that could save it — and the owner still did not plug it in. The verdict on the owner's choices is never stated; the scene states it, and the punch is saved for the final three words.

## Facts

| Item | Value |
|---|---|
| Prize pool | $2 |
| Paid places | 3 ($1 / $0.60 / $0.40) |
| Entry fee | None |
| Gate | `/output/entry.txt`, UTF-8, 1–200 characters, not only white space; brief cap 25 words or fewer |
| This entry | 91 characters including the trailing newline, 20 words |
| Deadline | 2026-12-15 14:00 Beijing time |
| Submissions | At most 10 per entrant per UTC day |

## How it runs

`main.ts` (Node 22, no dependencies) holds the line as a constant, validates it against the gate (character count including the trailing newline, and the 25-word cap), then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the file back to verify it byte for byte. It is deterministic: no network, clock, or randomness, and it writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`candidates.md` records the twelve candidate lines considered, how they scored against the judge brief in order, and the two revisions that produced the final text.

## License

MIT — see [LICENSE](LICENSE).
