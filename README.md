[![make.fun · u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/wantakimax6/one-star-reviews-entry/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/wantakimax6/one-star-reviews-entry/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

# One-Star Reviews of Planet Earth

Entry for the make.fun bounty
[One-Star Reviews of Planet Earth](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
— $2, winner takes all.

## The entry

> One star. The floor is lava underneath, the ceiling throws lightning, and the building shakes without warning. Worst safety record in the solar system.

A one-line, 1-star review of Planet Earth (151 characters), written as a
safety complaint about the planet itself: lava underfoot, lightning overhead,
earthquakes without warning — the worst safety record in the solar system.

## How it works

`main.ts` (TypeScript, Node 22+) holds the review line, validates it against
the gate — 1–159 characters, a single line, valid UTF-8, not only whitespace —
then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to
`/output/entry.txt`), creating the output directory if needed.

```sh
node main.ts
```

Run from any directory; the output path never sits under the repository root,
so the grader's read-only mount is no problem.

## Files

- `main.ts` — the entry program
- `package.json` — package metadata (`"type": "module"`, Node >= 22.18)
- `LICENSE` — MIT
