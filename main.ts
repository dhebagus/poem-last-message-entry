import * as fs from "node:fs";
import * as path from "node:path";

const POEM = `Drafts

2 a.m. The cursor blinks.
I miss you — three words, typed,
deleted, typed again,
then left to die in the white field
like a light left on in an empty room.

Your name sits at the top of the screen.
Below it, nothing. Below that,
the small grey text: seen 11:47 p.m.

I wrote: I'm sorry about the last thing I said.
I wrote: I heard your song in the grocery store.
I wrote: Are you awake?
Each time, my thumb hovered over send
and found the courage of a door left shut.

The phone goes dark on its own.
The words are still there in the morning,
unsent, unjudged, unanswered —
a letter addressed to no one,
sealed by a screen that never lit up.

Some nights I open the draft
just to read what I almost said,
the way you check a grave
to make sure the name is still spelled right.

That's all it is now. A name,
a blinking line, and three words
I keep — because sending them
would mean finding out
they were never enough.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters, not only whitespace.
if (POEM.length < 1 || POEM.length > 1000) {
  throw new Error(`poem length ${POEM.length} is outside the 1-1000 character gate`);
}
if (POEM.trim().length === 0) {
  throw new Error("poem must not be only whitespace");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, POEM, "utf8");
