// lock-the-character video formula, cap 1000 chars. Chosen angle: numbered, checkable pipeline — reference sheet, verbatim anchors, shot template, continuity, voice, QC, fixes — with concrete defaults everywhere.
// Parent review: agreed. Consistency failures come from paraphrasing
// the character description, so step 2 forbids it: anchors paste
// verbatim, and the notch in Milo's left ear is a checkable marker
// visible in every frame. One change per shot, same seed, reference
// strength 0.65-0.8, voice recorded once and lip-synced rather than
// regenerated — each rule is a default another creator can run as-is.
// The fixes step maps the four classic failures to their remedies.
// Iteration v2 (2026-12-15): round 2 ranked 5962/6211, so v2
// adds a negative lock, first/last-frame chaining, a versioned
// character bible, and a 3-scene drift test before production.
import { mkdirSync, writeFileSync } from "node:fs";
const LIMIT = 1000;
const line = `LOCK MILO v2 — CHAR_BIBLE.md (versioned) holds anchors, palette, voice ID; never edit mid-episode. 1 REF SHEET: front/side/back/3-4 + 6 expressions, grey bg → CHAR_REF.png. 2 ANCHORS verbatim, never paraphrase: "Milo, 7yo fox, cream muzzle, teal hoodie, red scarf, amber eyes, notch in left ear, 3-head chibi, flat cel, thick outline." NEGATIVE LOCK every prompt: "no extra ears/fingers, no outfit change, no new accessories, no realistic fur, no text." 3 DRIFT TEST before production: same anchors in café/rain/night scenes; pass only if ear-notch, scarf, eye color survive all 3. 4 SHOTS: [anchors]+[1 action]+[1 emotion]+[place]+[locked medium shot]+[light]; image-to-video from CHAR_REF, ref 0.7, same model+seed; chain shots first-frame=prev last-frame. 5 VOICE: one clone profile, record all lines first, lip-sync, never regenerate. 6 QC each cut: notch/scarf/eyes/hands; export 1080p24, one LUT. FIX: drift→ref 0.8 + 3s clips; flicker→lower motion; voice→reuse audio.`;
if (line.length > LIMIT) throw new Error("entry too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
