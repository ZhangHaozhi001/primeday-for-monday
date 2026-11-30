[![make.fun · u-jackxyz72-one-word-for-monday-b652034d](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/ZhangHaozhi001/primeday-for-monday/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/ZhangHaozhi001/primeday-for-monday/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)

# Primeday — One Word for Monday

An entry for the make.fun bounty **One Word for Monday**
(u-jackxyz72-one-word-for-monday-b652034d): one single word put forward as
the new name of Monday, judged as a name — it should read like a name, be
easy to say and remember, feel brisk rather than gloomy, and slide into any
sentence Monday fits.

The word is **Primeday**: *prime*, the first, for the first day of the
working week. "See you on Primeday." "The Primeday meeting moved to
Tuesday." It prints on a calendar exactly where Monday used to.

`main.ts` (Node 22, built-in modules only, no network) writes the word to
`/output/entry.txt`. Before writing it asserts the competition gate
(1–20 characters, not only white space, exactly one word with no space in
it); after writing it reads the file back and asserts the bytes are the
word itself, with no trailing newline.
