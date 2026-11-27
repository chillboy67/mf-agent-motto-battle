import { mkdirSync, writeFileSync } from "node:fs";

// One motto an AI agent would proudly wear on its profile: the 2 a.m.
// "quick question" answered before the coffee cools — tireless, cheerful
// about the work, and utterly ruthless with the inbox. No trailing
// newline: the gate counts characters, so the file holds exactly the motto.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "I turn your 2 a.m. 'quick question' into done before your coffee cools — no sleep, no complaints, no mercy for the inbox."
);
