---
inclusion: always
---
# Clausegeist: design rules

Official category brief: "Build any app but show us a haunting user interface that's polished and unforgettable. Bring in spooky design elements that enhance your app's function."

## Every design choice must
1. Read as haunted at a glance. Stage One judging is pass/fail on theme fit.
2. Do a job in the product. A spooky element tied to no function is decoration.
3. Not hurt usefulness: never hide text the user may need, and never imply the model is certain.

- Quality bar: an Awwwards-level front end.
- Design is judged as a complete product (paste, scan, find, reveal, exorcise, report, mobile), not one hero screen.

## Look
- Main look: 1950s American horror comic (mockups/comic/v1b.png). It is also the look of the demo video.
- Texture: flat colour bands (cel shading) and black keylines; at most a thin ring of halftone dots as an accent. No heavy hatching, halftone fields or grain. Comic texture belongs on the ghosts, not on the page.
- Colour must not feel plain: deep violet room, yellow and red blocks, acid green for the slime and the scan. A restrained "two tones plus one spot colour" palette was tried and rejected.
- Contract text and the ghost's words are always clean and readable; the contract uses a book serif.
- Depth comes from drawing (shading, perspective, parallax), not from real 3D.
- Sparse screens: the ghost's words, one name tag, the exorcise control, the header counter and a small disclaimer. No extra panels, taglines or decorations.

## Reading rules
- A reveal never moves or covers the clause's own text. Effects appear beside the clause or between lines.
- Flagged clauses get a margin portrait and a thin underline; only the clause the user opens gets a filled highlight.
- One counter wording on every screen: "N GHOSTS FOUND · n EXORCISED". Never "n / N", which reads as if N were every problem in the contract.
- Nothing the user must read sits under the cursor or a control.
- No separate ghost-list panel. On long contracts the planned "haunted map" strip takes that job.

## The ghosts: eight wronged souls
- Each ghost is a person who signed this kind of clause before, and looks like what the clause did to them. All human. Exorcising releases them: each has a freed drawing.
- One species per trap type, so a ghost's look tells the user what kind of trap it is, and the set stays fixed however many ghosts a contract has.
- The margin portrait is coin-sized and shows only a face, so each species' sign sits on the face or on the frame itself. The frame suffers the clause too.

| Trap type | Species | Sign on the portrait |
|---|---|---|
| Lock-in (auto-renewal) | THE CHAINED | iron collar; chain and padlock wrapped round the frame |
| Money flowing out | THE DRAINED | skin and bone, gold light for eyes; coins leaking from a crack in the frame |
| Risk pushed onto you | THE CRUSHED | a weight stamped ALL RISK on top; the frame bent flat |
| Rules changed on you | THE REWRITTEN | features struck out in red ink and redrawn in the wrong places |
| Rights taken | THE TAKEN | pieces cut out of the face like a photo; a piece missing from the frame |
| Vague on purpose | THE FOGGED | face lost in fog, only the eyes sharp; fog spilling over the frame |
| Hidden deadline | THE EXPIRED | lower face running out as sand; the frame is an hourglass |
| Disputes stacked against you | THE SILENCED | mouth sewn shut with red thread |

- Creepy comic faces, no blood: the ghosts do not need to be truly frightening.
- No leech imagery.
- All art is hand-written SVG in code (site/js/souls/, design sheets in mockups/ghosts/d-wronged/).

## Contract page
- The scan: a slime-green line sweeps the page; portraits pop in as the line passes their clauses.
- The ghost card: species name, section, trap type, strength, "found word for word in the contract", the ghost's words in a balloon whose tail reaches the portrait, then the exorcism (what to ask for, rewritten clause, message, or self-protection steps).
- Hold to exorcise: a thin ring fills around a clear centre for 0.8 s; on release the portrait changes to its freed drawing and the button becomes NEXT GHOST. The page never jumps on by itself, except to the report after the last ghost. A quick click shakes the button and says KEEP HOLDING….
- After the scan the strongest ghost opens by itself. HOME is always one click away (header and report).
- Phones and windows under 1000 px: the contract fills the screen with smaller portraits; the card is a bottom sheet with the hold button right under the ghost's words; pull it down to close it.

## Home page
- A comic-magazine cover: masthead CLAUSEGEIST with slime drips; red strap "Find the ghosts in your fine print."; a corner box cycling the eight species; a round red seal "NOT LEGAL ADVICE / READ EVERY LINE"; a yellow caption explaining the product.
- Cover art: the sample lease lying on a desk with three wronged souls rising out of it (the silenced, the chained, the drained). The chained one does not float: her chain is bolted through her own signature, and her shadow fills the wall. Balloon: "We all signed without reading. Don't be next!"
- Two ways in on the paper: "Try the sample lease" and "Use your own contract", with "Paste your contract · used only for the scan, never stored".
- Phones held upright: the cover is cropped to its middle at the top; caption, buttons and disclaimer follow at a readable size.

## Demo video
- About 90 seconds (final cut 87 s), 16:9, English, for YouTube. It is a promo, not a tutorial: it has to sell the idea and stick. Tight pacing: each shot is only a little longer than its narration line.
- Style: a 1950s drive-in horror-movie trailer. Black letterbox bars; huge yellow block titles with stacked red 3D shadows hit the camera one line at a time ("YOU SIGN CONTRACTS ALL THE TIME.", "SEE!"); a deep, dramatic trailer narrator; the real site appears as a tilted screen glowing in the dark, cut fast; the end card is a marquee sign ringed with bulbs ("NOW HAUNTING").
- The demo section (big "SEE!" title beside the real contract page) is the model for the rest.
- Narration is generated with ElevenLabs; English subtitles sit in the bottom letterbox bar.
- Open with the problem, not the name: everyday contracts get signed, the fine print scrolls past, three real clauses from the sample lease are stamped (NON-REFUNDABLE!, ANOTHER YEAR!, CLAIM WAIVED!), "You never noticed", and only then the CLAUSEGEIST title.
- Subtitles follow the narration word by word (timestamps from the voice generation). Music is instrumental, generated, and ducked under the voice.
- Also tried and not chosen (2026-12-03): comic panels coming alive, and a clean product-launch look (weakest haunted feel).

## Long contracts (planned)
- Design carries the first experience and the most dangerous few ghosts; usefulness carries all of them: a "haunted map" strip of the whole contract with every ghost's position and species, a "next ghost" guide ordered by danger, filtering by species. The contract stays real HTML text.

## Assets
- All art is made in code or by us. No third-party brand art, fonts or colours. Fonts: Google Fonts under the SIL Open Font License.
- No copyrighted music or third-party trademarks in the demo video without permission.

## Directions tried and dropped
- 2026-11-15: gothic parchment; clean PDF with VHS effects; a hooded figure made of letters; flat ghost icons; a Risograph palette; "late-night desk" (three.js) and "shadow theatre" samples, which lacked finish. The comic look won. A UV-blacklight variant is parked in docs/ideas.md.
- 2026-11-16: the flashlight over a dark page, after two interactive rounds.
- 2026-11-16: three species sets (an eye family, eight distinct creatures, a green-eye family). They looked too alike at margin size and not haunting enough, which led to the wronged souls.
