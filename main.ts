// Release Notes From Real Life — make.fun entry program.
// Writes one changelog line (max 160 chars) to /output/entry.txt.
//
// Candidates drafted (release-notes voice on everyday habits):
//  1. v3.0.1 - 'On my way' now deploys from couch, shoes off; real departure pending user standing up.
//  2. Known issue #FRIDGE-404: third fridge check in 10 minutes still returns same leftovers; user hits refresh anyway.
//  3. v0.9.8 - Wash cycle completes on time; laundry then marinates damp for 6 hours. Rewash is now the official second wash.
//  4. Known issue #BED-1: phone charger remains across room after lights-out; user chooses 4% battery over standing up.
//  5. v1.4.2 - Fixed: perfect comeback now loads in shower at 7:12 a.m.; Known issue: still crashes in the actual meeting.
//
// Picked #5: concrete time + shower/meeting contrast, changelog verbs, punch last.
// Revision: 'perfect/loads/still crashes in the actual meeting' -> 'flawless/renders/crashes on contact with actual boss'
// (fewer words, concrete person named, funniest phrase last, flatter release-note tone).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "v1.4.2 - Fixed: flawless comeback renders in shower at 7:12 a.m.; Known issue: crashes on contact with actual boss.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
