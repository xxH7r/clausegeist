# Workflow run: mockups-v1b-interactive-dark-and-lit (2026-11-15)

- Run id: wf_43ef0b1d3483ca86. Plan accepted by the owner: "v1b-interactive-mockups".
- Shape: step `ghosts` (shared ghost data), then steps `dark` and `lit` in parallel. All three are wf-coder agents on claude-opus-5.5 at effort xhigh (the owner's choice).
- Why: after choosing the v1b comic look, the owner wanted to feel it in motion and see both modes (lights-off discovery and lights-on work). He asked for parallel agents and fuller context than the previous run.

## Brief (summary)
Two interactive desktop prototype pages in the v1b comic look, sharing one ghost data file:
- `ghosts`: the 9 trap clauses of the sample lease (§2-§10) as ghosts, with name, trap type, strength, a verbatim quote, a plain-words line, and a draft fix (change to ask for, rewritten clause, message to the landlord).
- `dark`: lights-off page. Flashlight beam, hints in the dark, the full §4 sequence (tear, eye following the cursor, balloon, hold to exorcise, ink splash, fix card), a simpler flow for the other 8 ghosts, and a LIGHTS ON switch.
- `lit`: lights-on page. The whole lease readable, the 9 clauses marked in the margin, a ghost card with the fix, and a LIGHTS OFF switch.
The brief carried the owner's full visual feedback history, the product rules from steering, the existing v1b code to start from, and how to test with CDP.

## Results
- Reports by each agent: ghosts.md, dark.md, lit.md (this folder).
- Files: mockups/v1b/ghosts.js, mockups/v1b/dark.html (+ dark/), mockups/v1b/lit.html (+ lit/). Screenshots in mockups/v1b/dark/shots/ and mockups/v1b/lit/shots/.
- Checks reported: every quote matches the lease verbatim; both pages open from file:// with no console errors; every interaction was driven with real CDP mouse and keyboard events; the dark page was timed on the real GPU (median frame 6.1 ms at 165 Hz). The lit page's smoothness on a real GPU was not measured (its agent only had software rendering).
- During the run the owner saw the test Chrome window pop up with a "restore pages" bubble. The orchestrator messaged both page agents to add flags that hide it.

## Orchestrator review
- Dark page: the smooth elliptical beam with a keyline and a halftone ring fixes v1b's "sticker" light pool; text in the dark stays faintly readable; green hint eyes in the margin lead to ghosts. Weak point: during the §4 reveal, the text pushed around the tear jumbles and overlaps, so the clause is hardest to read at the moment that matters most.
- Lit page: crisp real HTML text, an eye in a torn slit per clause, a card whose balloon points at the eye. Weak points: all nine ghosts are the same eye; lime highlights on every quote are heavy; the ghost list adds a second panel to a screen meant to be sparse.
- The two pages word the counter differently ("GHOSTS n / 9" and "9 GHOSTS FOUND, MORE MAY HIDE" vs "9 GHOSTS FOUND · n / 9 CAUGHT").

## Owner's verdict
"Not bad" (不错的). His feedback after trying both pages:
- The flashlight beam is too big.
- The flash when a clause is detected is overdone.
- The ghost count must follow the contract, not stay fixed at 9.
- The ghosts look too much alike. He approved one ghost species per trap type (8 in all), each with its own reveal action, plus a plan for long contracts (haunted map, "next ghost" guide, lights-on filter by species). Both are recorded in .kiro/steering/design.md.
The fixes are not made yet; they are the next round.
