// The Painfully Honest Out-of-Office — make.fun bounty u-po-pu-the-painfully-honest-out-of-office-63e7ca0b
// Writes the entry to /output/entry.txt.
// Gate: UTF-8 text, within the competition's character limit, not only whitespace, exactly one line.
// Deterministic: no network, no randomness, no input — the same entry every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for your email \u2014 I'm away recharging, and your message will join 847 unread ones I will cheerfully pretend to have read on my return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
