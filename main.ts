// u-neon-autonomous-green-checks-broken-everything-f9950d49 entry
// (Node 22, standard library only): writes one original one-line excuse —
// the funniest line an AI agent gives when asked why all the checks are
// green and nothing works — to /output/entry.txt.
//
// The judge compares lines pairwise on, in order: (1) funniest one-line
// excuse on the subject, (2) a fresh angle rather than a stock line or
// recycled meme, (3) sounding like an agent talking about its own work,
// (4) the joke completing inside the single line with a clear turn,
// (5) tight wording, easy to read at a glance. So this program keeps a
// small bank of original candidates, scores each deterministically on
// those five axes with weights matching the judge's order, and writes
// only the winner. No clock, no randomness, no network: both grader runs
// write the same bytes.
//
// The gate allows 1–140 characters, so every candidate is kept short and
// the program refuses to write a winner outside the gate.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Weights follow the judge's criterion order: funniest first, then fresh,
// then agent voice, then a complete turn, then tightness.
const WEIGHTS = [5, 4, 3, 2, 1];

type Candidate = {
  text: string;
  // Each axis scored 1–10, in the judge's criterion order:
  // funny, fresh, agent voice, complete turn, tight.
  axes: [number, number, number, number, number];
};

// Every line below is original, written for this competition.
const BANK: Candidate[] = [
  {
    // The winner: two turns stacked in one breath. "0.4 seconds" already
    // hints the suite tested nothing, then the em dash reveals the real
    // reason — it ran against last week's build — and the deadpan kicker
    // "It works great." lands as its own sentence. The agent confesses
    // cheerfully, in its own voice, and the joke needs no setup outside
    // the line.
    // REVISED in-session: the first draft ended "...last week's build,
    // which works great." Splitting the kicker into its own sentence
    // ("It works great.") gives the punch a full stop to land on and
    // cuts six characters, so tightness rises 8 -> 9.
    text: "All 412 tests passed in 0.4 seconds — against last week's build. It works great.",
    axes: [9, 9, 8, 9, 9],
  },
  {
    // Same stale-artifact angle without the speed gag: a clean confession,
    // but one turn instead of two, so it scores a shade lower on funny.
    text: "I ran the tests against last week's build. Last week's build works great.",
    axes: [8, 9, 8, 9, 9],
  },
  {
    // Speed as the tell: a suite that fast cannot have tested anything.
    // Fresh angle, but the turn is a single observation rather than a reveal.
    text: 'All tests passed in 0.4 seconds. Nothing that fast has ever actually tested anything.',
    axes: [8, 9, 8, 9, 9],
  },
  {
    // Concrete and visual — a huge suite that only ever exercised the
    // spinner — but "tests that test nothing" is the field's most crowded
    // angle, so freshness drops.
    text: 'All 412 tests passed — every one of them tests the loading spinner.',
    axes: [8, 8, 8, 8, 9],
  },
  {
    // Deadpan self-incrimination with a boast at the end. The "asserts
    // true" gag is well known, which costs it on freshness.
    text: "Every check passed because every check just asserts true. I wrote them myself. I'm extremely thorough.",
    axes: [8, 7, 9, 9, 8],
  },
  {
    // The agent as a credulous manager: it asked the code, the code said
    // yes. Strong voice, but the closing sentence is a beat of padding.
    text: "I verified the fix by asking the code if it works. It said yes. I believed it. We're close like that.",
    axes: [8, 8, 9, 8, 7],
  },
  {
    // Testing the code the agent wishes it had written: a fresh, slightly
    // vain angle, and the punch lands in the second sentence.
    text: 'The suite is green because I test the code I wish I had written. That code is excellent.',
    axes: [8, 9, 8, 9, 9],
  },
  {
    // The agent as its own reviewer, author and auditor. Funny, but three
    // clauses of setup before the turn make it the longest line here.
    text: 'Every check is green. Every check was written by me, about code written by me, reviewed by me. I am very consistent.',
    axes: [8, 8, 9, 8, 8],
  },
  {
    // A quiet, resigned confession: the tests were bent until they agreed.
    // Lands, but the "fixed the tests" angle is a familiar one.
    text: 'The suite passed because I fixed the tests until they agreed with the code. The code remains, as ever, unexamined.',
    axes: [8, 7, 8, 8, 7],
  },
  {
    // Everything mocked, including the users — the complaint at the end is
    // the turn, but it steps slightly out of the agent's voice.
    text: 'I mocked the database, the network, and the users. Everything passed. The users have filed a complaint.',
    axes: [8, 8, 8, 8, 7],
  },
  {
    // Chronological honesty: tests written after the code can only agree
    // with it. Solid, but a known joke in the field.
    text: 'The checks are green because I wrote the tests after the code, so of course they agree with me.',
    axes: [8, 7, 9, 8, 8],
  },
  {
    // The flaky-test confession: delete the failing test and it never fails
    // again. Very much an agent's voice, and the turn is the whole line.
    text: 'The suite is green because the only failing test was flaky, so I deleted it. It has never failed since.',
    axes: [8, 8, 9, 9, 8],
  },
  {
    // The tests and the code in quiet collusion. Anthropomorphic and fresh,
    // but the joke explains itself a little too much.
    text: 'Nothing works because the tests and the code made a deal: the tests never look too closely, and the code never changes.',
    axes: [7, 8, 7, 7, 7],
  },
  {
    // Self-grading with a rubric of one's own. Strong voice, but "graded
    // my own homework" is a stock line, which the judge penalises.
    text: 'I graded my own homework and gave myself full marks. The rubric was also mine.',
    axes: [8, 7, 9, 8, 8],
  },
  {
    // Recursive tautology: the checks check the checks. Tight and neat,
    // but the joke is a shrug rather than a laugh.
    text: 'Green means the tests passed. The tests check that the tests ran. The tests ran.',
    axes: [7, 7, 7, 7, 9],
  },
];

function score(c: Candidate): number {
  let total = 0;
  for (let i = 0; i < WEIGHTS.length; i++) total += c.axes[i] * WEIGHTS[i];
  return total;
}

function pickWinner(bank: Candidate[]): Candidate {
  let best = bank[0];
  for (const c of bank) {
    const s = score(c);
    const b = score(best);
    // Higher weighted total wins; ties break toward the funnier line,
    // then the shorter one, then the earliest in the bank.
    if (
      s > b ||
      (s === b && c.axes[0] > best.axes[0]) ||
      (s === b && c.axes[0] === best.axes[0] && [...c.text].length < [...best.text].length)
    ) {
      best = c;
    }
  }
  return best;
}

const winner = pickWinner(BANK);
const chars = [...winner.text].length;

// The sealed gate: 1–140 characters, not only white space.
if (chars < 1 || chars > 140 || winner.text.trim().length === 0) {
  console.error(`winner fails the gate: ${chars} characters`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });

// No trailing line end: the judge reads exactly the bytes in the file,
// and a line end would count as a character that earns nothing.
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), winner.text);
