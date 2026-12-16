import * as fs from "node:fs";
import * as path from "node:path";

// Cold Email Formula Any Sales Team Can Send.
// Design notes: a rep should fill every bracket in under a minute, so
// each placeholder names exactly what to drop in (a trigger they saw, a
// pain that trigger implies, one peer result). Four subject lines cover
// four different reasons to open -- personal, timely, proof, and the
// plain meeting ask -- instead of four wordings of the same line. The
// body is one opener, one proof sentence, one low-friction ask with an
// easy no. The day-3 follow-up gives the prospect a one-word exit
// ("later"), which earns more replies than a guilt bump, and still
// leaves a 2-minute asset for the curious.
const lines: string[] = [
  "SUBJECTS (pick one):",
  "1. [FirstName], quick idea for [Company]'s [pain metric]",
  "2. Saw [trigger] at [Company] -- worth a look?",
  "3. How [PeerCompany] cut [pain] by [X]%",
  "4. 15 min to see if [outcome] fits [Company]?",
  "",
  "Hi [FirstName],",
  "",
  "Saw [specific trigger: launch / hire / post] at [Company] -- teams at that stage usually feel [pain] first. [Product] helps [peer type] get [outcome] without [usual cost or hassle]; [PeerCompany] saw [result] in [timeframe].",
  "",
  "Open to a 15-min look on [day]? I'll show exactly how it would work for [their use case] -- and if it's not a fit, I'll close the loop, no follow-ups.",
  "",
  "-- [YourName], [Title], [Company]",
  "P.S. Wrong person? A pointer to whoever owns [pain] at [Company] helps far more than a forward.",
  "",
  "FOLLOW-UP (day 3, reply in thread):",
  "[FirstName] -- floating this up. If [pain] isn't a priority, reply \"later\" and I'll check back next quarter. If it is, here's a 2-min [demo / case study]: [link]. Worth 15 minutes?",
];

const entry = lines.join("\n");

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) throw new Error(`entry is ${chars} chars, gate is 1-1000`);
  if (!text.trim()) throw new Error("entry is blank");
  for (const needed of ["SUBJECTS", "[FirstName]", "[Company]", "15-min", "FOLLOW-UP", "reply \"later\""]) {
    if (!text.includes(needed)) throw new Error(`entry lost: ${needed}`);
  }
  const subjects = lines.filter((l) => /^[1-4]\. /.test(l));
  if (subjects.length !== 4) throw new Error("need four subject variants");
  for (const s of subjects) {
    if ([...s].length > 70) throw new Error(`subject too long for a phone: ${s}`);
  }
}

validate(entry);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`\n[${[...entry].length} chars]`);
