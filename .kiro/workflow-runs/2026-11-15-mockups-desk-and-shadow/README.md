# Workflow run: mockups-desk-and-shadow-directions (2026-11-15)

- Run id: wf_b741ac02aca50a3f. Plan accepted by the owner: "haunted-contract-mockups-ab".
- Shape: two wf-coder agents in parallel (model claude-opus-5.5, effort xhigh), one per visual direction, joined when both finished.
- Why: the owner wanted to compare two non-comic directions side by side, and asked for parallel agents both for speed and to use Kiro's multi-agent workflows.

## Brief (summary)
Make two static 1440x900 mockups of the same screen (the §4 security-deposit ghost "THE LEECH" in the sample lease), one per direction:
- A, "late-night desk": real 3D paper on a dark desk, a face pushing up under the paper, warm flashlight, cold moonlight, cyan-green ghost glow.
- B, "shadow theatre": the clause casts a monster's shadow on the wall behind the contract, paper-cut layers, amber, black and cold purple.
Constraints: sparse screen, light texture, not comic, colour not plain, reads as haunted at a glance, contract text readable, all art made in code, files only in G:\Kiroween2026.

## Results
- A: mockups/real/desk.html + desk.js (three.js r160), rendered to mockups/real/desk.png. The agent reviewed its render at full size and zoomed in over several rounds.
- B: mockups/real/shadow.html + shadow.js (canvas and SVG, no three.js), rendered to mockups/real/shadow.png. The agent reviewed several renders, including zoomed views of the monster and the hand.
- The agents' full final reports were not saved to disk in this run; only these summaries survive. From the next run on, each agent writes its report into this folder's sibling for that run.

## Review
- Orchestrator review: the desk was cinematic but lit flatly, its paper and wood looked fake, it had no post-processing, the face relief was weak, and the face bent the text of other clauses. The shadow was colourful and clearly Halloween but flat, cartoonish and busy, and the monster did not read as cast by §4.
- Owner's verdict: "the output isn't very good, no finish; the desk is slightly better." This led to dropping real 3D for now and returning to the comic style (see .kiro/steering/design.md).
