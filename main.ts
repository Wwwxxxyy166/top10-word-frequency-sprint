// Fastest Top-10 Word Frequency Sprint in Node (make.fun entry).
//
// Contract (kit competition.yaml): the grader runs `node main.ts` once per
// test; the program reads /input/<id>.in (the only file in /input: lowercase
// a-z words separated by spaces, tabs, LFs and CRs) and writes the ten most
// frequent words to /output/<id>.out, one "<word> <count>" per line, count
// descending then word lexicographically ascending; fewer than ten distinct
// words means all of them. 1.5s wall cap per test, Node standard library
// only, least total CPU wins. When no /input file exists (the listing's
// public sample check), it reads stdin and writes stdout instead.
//
// Speed notes: one latin1 read, one split on the exact separator class the kit
// guarantees, counting in a Map (a plain object would miscount the word
// "constructor"), then a single pass over the distinct words keeping only
// the best ten by insertion -- no sorting of every distinct word, and ties
// at the 10th place are resolved lexicographically during that insertion.

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

let name: string | undefined;
try {
  name = readdirSync('/input').find((n) => n.endsWith('.in'));
} catch {
  name = undefined;
}

const text =
  name === undefined
    ? readFileSync(0, 'latin1')
    : readFileSync('/input/' + name, 'latin1');

const counts = new Map<string, number>();
for (const word of text.split(/[ \t\r\n]+/)) {
  if (word !== '') counts.set(word, (counts.get(word) ?? 0) + 1);
}

// Keep the best ten, ordered count-desc / word-asc, by insertion.
const top: [string, number][] = [];
for (const [word, count] of counts) {
  let i = top.length;
  if (i === 10) {
    const last = top[9];
    if (count < last[1] || (count === last[1] && word > last[0])) continue;
  }
  while (
    i > 0 &&
    (count > top[i - 1][1] || (count === top[i - 1][1] && word < top[i - 1][0]))
  ) {
    top[i] = top[i - 1];
    i--;
  }
  top[i] = [word, count];
  if (top.length > 10) top.length = 10;
}

let out = top.map(([word, count]) => word + ' ' + count).join('\n');
if (out !== '') out += '\n';

if (name === undefined) {
  process.stdout.write(out);
} else {
  writeFileSync('/output/' + name.slice(0, -3) + '.out', out);
}
