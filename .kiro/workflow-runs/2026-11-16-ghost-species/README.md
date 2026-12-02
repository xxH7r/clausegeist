# 2026-11-16 · Ghost species setting sheets (workflow wf_7f7cb2ddfc97ddca)

## Brief
- Owner's request: "鬼的形象设计必须提上日程了，现在过于同质化" (ghost design must start now; the ghosts look too alike). Sub-agents allowed for this round.
- Task: design the 8 ghost species (one per trap type) as static setting sheets in the v1b American horror-comic look: the look, where it enters, the reveal action that acts out its clause, where it stays afterwards, the exorcise result (same hold gesture for all), and the ghost at real product size.
- Three directions in parallel, one per agent, to answer open decision 1 (does the eye-in-a-slit stay as a shared family trait?):
  - A: keep the torn-slit eye on every species.
  - B: eight fully distinct ghosts, sharing only palette and ink style.
  - C: eight different bodies sharing only the green eye pair.
- Each agent also answers open decision 2 (where a ghost stays after its reveal) with its own pick.
- Rules: the clause text is never covered or moved; light texture, comic texture on the ghost only; all art in code; Chinese glosses for the owner.
- Course correction sent mid-run to all three sessions: the owner dropped the flashlight and the lights-off page. Design for the readable lights-on page only, inside the 116 x 94 margin-marker box.

## Plan
`ghost-species-setting-sheets`: one parallel group (join allSettled) with species-a, species-b, species-c, each wf-coder on claude-opus-5.5 at xhigh effort. Output in `mockups/ghosts/<a-eye-family|b-distinct|c-green-eyes>/`, reports in this folder.

## Results
| Direction | Overview sheet | Species sheets | Report |
|---|---|---|---|
| A · Eye family | `mockups/ghosts/a-eye-family/a-00-family.png` | a-01 … a-08, plus a-09-where-it-stays | species-a.md |
| B · Eight distinct | `mockups/ghosts/b-distinct/B-0-overview.png` | B-1 … B-8 (2x) | species-b.md |
| C · Green-eye family | `mockups/ghosts/c-green-eyes/c-00-family.png` | c-01 … c-08, plus c-09-actual-size-page (1x and @2x) | species-c.md |

- All three finished; no console errors in final renders. All work stayed on the lit page after the correction.
- B added an in-code pixel check: 0 changed pixels in the flagged clause's letters across all 48 story panels.
- All three picked the same answer to decision 2: the reveal plays once around the clause (margin, gaps, room), then the ghost goes back to its own margin box and stays there.
- All three merged the per-clause names into one name per species (FEE FIEND → LEECH; BOILER BANSHEE and NIGHT HAG → DEAD WEIGHT). Whether ghosts keep a personal name is open.
- The sample lease has no hidden-deadline clause, so every direction showed the hourglass species on an example clause it wrote.

## Orchestrator review (after looking at the overview sheets and the leech sheet of each direction)
- A: the most careful shading and depth, but every species is centred on the same eye, so at margin size the first read is still "an eye in a slit". It does not fully fix the "too alike" complaint. Several species read as objects with an eye stuck on.
- B: the strongest variety and the most horror-comic character (screaming padlock, eyeless lamprey mouth, faceless judge with red eyes, grinning fog). Margin-size icons tell the species apart best. New idea that changes an agreed rule: each species leaves its own underline style (chain links, drips, squiggle…) instead of one thin line; needs the owner's OK. Weakest small read: the skeleton hand.
- C: different bodies with one shared green eye pair, plus a clear state system (waiting: only eyes peek; shown; exorcised: eyes shut). The drawing is softer and cuter than A or B, less horror. The red leech and pink hand are close in colour.
- Risk flagged in B and C: the Shapeshifter writes made-up rules beside the clause ("+ $50 PET FEE", "+ NEW FEE: $40 A MONTH"). A user could take that for contract text. A placeholder ("+ NEW RULE ???") was suggested by agent C.

## Owner's verdict
2026-11-16: "还不错，但是有点不够恐怖" (not bad, but not scary enough). After discussion: "如果要营造一些恐怖氛围的话，形象要重新去规划了，现在的形象有些不太好，特别是水蛭，我很讨厌" (to build a horror mood the looks must be re-planned; the current looks are not good; he especially hates the leech). None of A, B, C is taken forward as is.
