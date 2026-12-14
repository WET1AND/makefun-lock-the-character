// lock-the-character video formula, cap 1000 chars. Chosen angle: numbered, checkable pipeline — reference sheet, verbatim anchors, shot template, continuity, voice, QC, fixes — with concrete defaults everywhere.
// Parent review: agreed. Consistency failures come from paraphrasing
// the character description, so step 2 forbids it: anchors paste
// verbatim, and the notch in Milo's left ear is a checkable marker
// visible in every frame. One change per shot, same seed, reference
// strength 0.65-0.8, voice recorded once and lip-synced rather than
// regenerated — each rule is a default another creator can run as-is.
// The fixes step maps the four classic failures to their remedies.
import { mkdirSync, writeFileSync } from "node:fs";
const LIMIT = 1000;
const line = `1 REFERENCE SHEET: front/side/back/3-4 views + 6 expressions (neutral/smile/laugh/sad/angry/surprised), grey bg, same outfit → CHAR_REF.png. 2 ANCHORS, paste verbatim every prompt, never paraphrase: "Milo, 7yo fox, cream muzzle, teal hoodie, red scarf, amber eyes, notch in left ear, 3-head chibi, flat cel shading, thick outline." 3 SHOT TEMPLATE: [anchors]+[one action]+[one emotion]+[location]+[locked-off medium shot, eye-level]+[lighting]; one change per shot. 4 CONTINUITY: same model/version/seed, image-to-video from CHAR_REF (ref strength 0.65-0.8), wardrobe/prop checklist per shot, no new accessories. 5 VOICE: one cloned profile, fixed pitch/speed; record all lines first, lip-sync to that audio, never regenerate per scene. 6 QC: upscale last, deflicker, check ear-notch/scarf/eye color at every cut, reject morphing hands; export 1080p24, one LUT. 7 FIXES: drift→raise ref strength, clips 3-5s; outfit change→anchors first; flicker→lower motion; voice shift→reuse original audio.`;
if (line.length > LIMIT) throw new Error("entry too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
