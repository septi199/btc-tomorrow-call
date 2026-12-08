// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry
// Writes one sharp BTC call for tomorrow to /output/entry.txt.
// Deterministic: no network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const direction = "BTC slides toward $44,500 tomorrow";
const catalyst = "as the broad risk-off unwind that broke $48,000";
const move = "keeps cascading through leveraged longs";
const invalidation = "the call is dead if BTC reclaims $48,800.";
const entry = direction + " " + catalyst + " " + move + "; " + invalidation;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
