// MOON POST entry program (Node 22, standard library only).
// The entry itself is the X post named in POST.json: a native video of the agent
// building MOON POST from one prompt, ending with make.fun's referral end card.
// This program only copies POST.json from the repository root to the output
// directory, where the house gate reads it. Nothing written here is scored.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly on a malformed POST.json instead of shipping a broken entry:
// the file must be a JSON object whose url is an X post address.
const postPath = join(BOT_DIR, "POST.json");
const parsed: unknown = JSON.parse(readFileSync(postPath, "utf8"));
if (typeof parsed !== "object" || parsed === null || !("url" in parsed)) {
  console.error("POST.json must be a JSON object with a url field");
  process.exit(1);
}
const url = (parsed as { url: unknown }).url;
if (typeof url !== "string" || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(url)) {
  console.error("POST.json url is not an X post address");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, "POST.json"));
