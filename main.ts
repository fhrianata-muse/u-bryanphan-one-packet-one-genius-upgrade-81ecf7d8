import * as fs from "fs";
import * as path from "path";

// One Packet, One Genius Upgrade — one vivid sentence, 175 chars.
// Chosen concept: render chicken skin in the dry pot, bloom the packet
// spice in the golden schmaltz, crown the bowl with crackling shards.
// One upgrade only (rendered schmaltz + its crackling), bought and done
// tonight, no egg / cheese / chili oil anywhere in the line.
const ENTRY =
  "Render a chicken thigh skin in the dry pot until it crackles, bloom the instant noodle spice in its golden schmaltz before boiling, then crown the bowl with shattering shards.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 180 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-180`);
}
console.log(`entry.txt: ${text.length} chars`);
