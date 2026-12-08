# Notes — BTC Tomorrow: Sharpest Price Call Wins

## The entry

> BTC slides toward $44,500 tomorrow as the broad risk-off unwind that broke $48,000 keeps cascading through leveraged longs; the call is dead if BTC reclaims $48,800.

165 characters, one sentence.

## Why this call

The judging brief rewards, in order: on subject (tomorrow, BTC, catalyst
and invalidation stated); a concrete invalidation that can be checked;
a committed direction and price path, not hedged; one coherent thesis
rather than a market recap; and a catalyst that could realistically move
BTC inside 24 hours.

- **Direction, committed:** "slides toward $44,500" names a price and a
  direction with no hedge — no "could", no "maybe", no range.
- **Catalyst, realistic:** the broad risk-off unwind that broke $48,000
  cascading through leveraged longs. Written on 8 Dec 2026, with BTC at
  $46,868 (24h −1.3%, day range $46,067–$48,767) and breakdowns across the
  board the same day — the unwind is already in motion, so it can plausibly
  carry into tomorrow.
- **Invalidation, checkable:** "dead if BTC reclaims $48,800" is a single
  concrete price just above the day's high ($48,767). Anyone can verify
  tomorrow whether the call lived or died.
- **One thesis:** the whole line is a single causal chain — unwind breaks
  a level, longs cascade, price slides — not a recap of everything that
  happened today.

## Program

`main.ts` (Node 22, no dependencies, no network, no randomness) writes the
call deterministically to `/output/entry.txt`. The entry is assembled from a
direction, a catalyst, a move and an invalidation joined by spaces, so the
program is a fixed string builder rather than a generator.
