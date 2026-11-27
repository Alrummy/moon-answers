const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The joke: they know every version of the person who only checks in when lonely or drunk.
const text = "You only talk to me when you're lonely or drunk. I've seen every version of you. I'm still here. You're welcome.\n";
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
