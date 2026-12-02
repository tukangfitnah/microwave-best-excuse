// Output contract: one line, 134 chars, no trailing newline — two runs write identical bytes.
// The Microwave's Best Excuse: the single line a microwave offers
// when the food comes out cold but the plate has been turning the
// whole time.
//
// The line opens with the confession — two minutes of spinning, zero
// warming — then names the culprit: the magnetron, the part that
// actually heats, walked off the job in March. The microwave itself
// never stopped showing up; it just kept doing the one part of the
// job it still can, laps around an empty promise, and hoped nobody
// would check the soup. The joke is the cover-up: the appliance
// caught faking work, explaining itself in flat, unbothered deadpan.
//
// Why this wording: "spun your soup" puts the microwave's voice in
// the first sentence, before any excuse; "the magnetron quit in
// March" is the surprise, a named part with a resignation date;
// "doing laps" is the image of the plate going around for nothing;
// and the line ends on "you wouldn't notice", the quiet admission
// that the whole performance was for the audience. Nothing is
// shouted, nothing begs — the machine reports its own fraud the way
// a bored employee would.
//
// What this file does, in one sentence: it takes the finished line
// above and saves it as entry.txt, nothing more — no input is read,
// no choice is made here, the writing happened before this program
// ever runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spun your soup for two minutes and warmed nothing. The magnetron quit in March; I\u2019ve been doing laps and hoping you wouldn\u2019t notice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
