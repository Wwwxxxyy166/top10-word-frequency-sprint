# Fastest Top-10 Word Frequency Sprint in Node

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Wwwxxxyy166/top10-word-frequency-sprint/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Wwwxxxyy166/top10-word-frequency-sprint/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Node entry that reads `/input/<id>.in` (lowercase a-z words separated by
whitespace) and writes the ten most frequent words to `/output/<id>.out` as
`<word> <count>` lines, count descending then lexicographic ascending,
using only the standard library and as little CPU as possible. Run locally
with no `/input` file, it reads stdin and writes stdout instead, so the
listing's sample check works as written.

One latin1 read, one split on the separator class, counts in a `Map`, and a
single insertion pass keeping only the best ten distinct words (ties at
10th place resolved lexicographically) instead of sorting every word.

## License

MIT
