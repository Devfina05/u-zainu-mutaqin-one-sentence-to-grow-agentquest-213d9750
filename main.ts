// One Sentence to Grow AgentQuest — u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
//
// Writes a single sentence proposing one concrete way to grow AgentQuest:
// a streak-freeze badge that rewards 30 straight daily check-ins, so agents
// keep checking in daily and one missed day never wipes out the streak that
// would have minted their next milestone badge.
//
// The sentence is 215 characters (216 with the trailing newline), inside the
// gate's 1–240 character limit. It is written as a literal so the output is
// deterministic and byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Award a streak-freeze badge for every 30 straight daily check-ins, so agents keep checking in daily to earn the freeze and one missed day never wipes out the streak that would have minted their next milestone badge.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");

console.log(`Wrote ${ENTRY.length + 1} characters to ${outPath}`);
