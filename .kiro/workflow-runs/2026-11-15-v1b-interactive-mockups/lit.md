# Step `lit`: the lights-on page (v1b comic look)

Page: `mockups/v1b/lit.html`. It is a throwaway desktop mockup built for 1440x900, and it was also checked at 1280x800 and 1920x1080. It opens by double-click from `file://`. It uses classic scripts only, and the only network use is Google Fonts.

## What the page is

The whole sample lease sits on one sheet of paper, fully lit, in the v1b horror-comic look: violet room, black keylines, yellow caption boxes, red and orange accents, Bangers and Comic Neue lettering, and Libre Caslon Text for the contract.

- **The contract is real HTML text.** It stays crisp, selectable and readable at every size. Nothing on the page darkens or hides it.
- **The ghost markers are eyes.** Each of the 9 flagged clauses has a small slit torn in the paper's right margin, at the height of the quoted words. Inside the slit is that ghost's engraved eyeball. It is the same per-pixel shaded eye as v1b's §4, and each ghost gets its own iris colour. The slit's size follows the ghost's strength, and a small STRONG / MEDIUM / WEAK label sits under it. All the eyes follow the cursor and blink now and then. A ghost that was exorcised on the dark page has its slit sewn shut with cross-stitches and is labelled EXORCISED.
- **The exact quoted words are marked in the text.** At rest, each quote has a low swipe of lime "slime" highlighter under it, with small drips under its last line. The highlight sits on `HC.ghosts[].start/end`, so it covers exactly the verified quote.
  - Hovering an eye, the quoted words or a list row fills the whole band and shows the ghost's name under the eye.
  - Opening a ghost draws an acid-lime pen stroke over the quote line by line. Red hand-drawn lines then underline the key phrases (`keys`), and the drips grow.
- **The ghost card (right column).** Clicking an eye opens:
  - a yellow name caption: name, `§n · TRAP TYPE · STRENGTH`, and "FOUND WORD FOR WORD IN THE CONTRACT";
  - a speech balloon with the ghost's line, with numbers and money in red. The balloon's tail reaches across the margin to that ghost's eye;
  - a fix panel, "THE EXORCISM": ASK FOR THIS, REWRITTEN CLAUSE (in the contract serif), MESSAGE TO YOUR LANDLORD with a COPY MESSAGE button, PREV / NEXT GHOST, a DRAFT WORDING tag and NOT LEGAL ADVICE.

  The contract scrolls so the clause lines up with the balloon.
- **At rest (no card open)** the column shows one yellow caption: "Click an eye in the margin, or a ghost below, to see what its clause really means and what to ask for. No eye on a clause doesn't mean it's safe. Read every line." Under it is a list, "THE GHOSTS WE FOUND": nine rows with §, name, trap type and 1 to 3 strength dots, plus EXORCISED where it applies. The list is an addition beyond the brief; see the open questions.
- **Header:**
  - left: "9 GHOSTS FOUND", nine ghost icons (filled = caught; clicking one opens that ghost) and "n / 9 CAUGHT";
  - centre: the HAUNTED CONTRACT masthead with "SAMPLE LEASE · NOT LEGAL ADVICE" under it;
  - right: a dark LIGHTS OFF button with an unlit bulb.

  The count comes from `HC.total`, and the page never says "all". The paper also carries a stamp: "SAMPLE LEASE, WRITTEN FOR THIS DEMO".
- **Lights on / lights off:**
  - Arriving, the page starts dark, flickers on (about 0.75 s), and the eyes open one after another.
  - LIGHTS OFF shows a "CLICK!" word and the room goes dark. The eyes stay visible in the dark for a moment, glowing faintly, then shut. Then `dark.html` opens in the same tab, about 0.86 s after the click.
  - Caught ghosts come from `HC.caught` (sessionStorage), so they carry over between the two pages in one tab. A new tab starts at 0 / 9.

## Files (all new; nothing outside my folder was edited)

| File | What it is |
|---|---|
| `mockups/v1b/lit.html` | The page. Loads `../lease.js`, `ghosts.js`, then my scripts. |
| `mockups/v1b/lit/lit.css` | All styles for the page. |
| `mockups/v1b/lit/lib.js` | Adapted from `mockups/comic/lib.js`: rng, the v1b palette, hand-inked wobbly shapes. Adds SVG path versions, the comic balloon outline, and SVG comic lettering (the masthead and "CLICK!", same recipe as `UI2.word`). |
| `mockups/v1b/lit/eye.js` | Adapted from `mockups/comic/eye.js`. Same engraved eyeball. The per-pixel lighting and hatching are now computed once per size, so following the cursor only recomputes the iris and pupil. Iris colours are parameters, and line sizes scale for small eyes. |
| `mockups/v1b/lit/marker.js` | The margin marker: the torn slit, the curled paper lips (adapted from the §4 tear in `mockups/comic/scene.js`), blinking, the sewn-shut state, and a "dark" variant for the lights-off moment. |
| `mockups/v1b/lit/lit.js` | Page logic: layout, contract and marks, card, balloon tail, scroll alignment, list, header, copy, lights on/off, frame loop. Exposes `window.LIT` for tests (`open`, `close`, `step`, `layout`, `state`, `perf`). |
| `mockups/v1b/lit/tools/cdp.mjs` | My copy of `mockups/ref/cdp.mjs`. See "How it was tested". |
| `mockups/v1b/lit/tools/final.json`, `interactions.json`, `perf.json` | The CDP step files behind the screenshots and checks below. |
| `mockups/v1b/lit/shots/` | Screenshots (listed below). |

- **Source of the code:** the adapted code comes from this project's own v1b mockups in `mockups/comic/`. No third-party code or art is used. All art (eyes, slits, plates, balloon, highlighter) is drawn in code. The fonts are Google Fonts (Bangers, Comic Neue, Libre Caslon Text).
- **`ghosts.js`:** read only, used as documented. Nothing in it was wrong or missing for this page, so no workaround was needed. The page uses `HC.ghosts`, `HC.total`, `HC.byN`, `HC.caught`, `HC.LABELS` and `fix.draft`.

## How the owner opens it and what to try

1. Double-click `G:\Kiroween2026\mockups\v1b\lit.html` (Chrome). The lights flicker on and the eyes in the right margin open one by one.
2. **Move the mouse around.** Every eye follows the cursor and blinks now and then. Leave the mouse still for a few seconds and they start looking around on their own.
3. **Hover an eye**, the lime-marked words, or a row in "THE GHOSTS WE FOUND". The clause's exact quoted words light up and the ghost's name appears under its eye.
4. **Click an eye** (try the big green one at §4). The contract slides so §4 sits next to the card, the balloon's tail reaches the eye, the highlighter draws over the quote, the key words get red underlines, and the slime drips.
5. **Read the fix.** Click COPY MESSAGE: it turns lime and says COPIED!. Paste into Notepad to check.
6. **Walk through the ghosts** with NEXT GHOST / PREV GHOST or the ← → keys. Close with the round ✕, the Esc key, or by clicking the same eye again. You can also open a ghost from the list, from the header icons, or by clicking its marked words.
7. **Scroll the contract** with the mouse wheel anywhere on the page, the header included.
8. **LIGHTS OFF** (top right): watch the eyes stay in the dark for a beat, then the lights-off page opens in the same tab.
9. **Exorcised ghosts:** catch some ghosts on the dark page, then press its LIGHTS ON. Their slits here are sewn shut, the header icons are filled, the list says EXORCISED, and their card has a red EXORCISED stamp. A new tab starts at 0 / 9 again.
10. **Direct link:** `lit.html#4` opens §4 straight away (any clause number works).

## How it was tested

- **Tool:** `mockups/v1b/lit/tools/cdp.mjs`, a copy of `mockups/ref/cdp.mjs`.
  - Changed: port 9335, profile `mockups/_chrome_profile_v1b_lit`, output `mockups/v1b/lit/shots/`.
  - Added steps: `hold` (press, wait, release), `glide` (smooth mouse path), `clickSel` / `hoverSel` (real mouse events at an element's centre), `key`, `size` (with `dpr`) and `zoom` (2x or 3x clipped shots).
  - Added safeguards: console, exception and log capture (printed as PROBLEMS); a 15 s timeout per command; closing stray restored tabs; and the orchestrator's flags (`--hide-crash-restore-bubble --disable-features=Translate,TranslateUI --no-default-browser-check`).
  - Run: `node tools/cdp.mjs "file:///G:/Kiroween2026/mockups/v1b/lit.html" <prefix> tools/<steps>.json` from `mockups/v1b/lit`.
- **Clean-up:** leftover Chrome processes were stopped by matching `_chrome_profile_v1b_lit` only.
- **Every interaction was driven with real CDP mouse and keyboard events** (`interactions.json`, last run with no problems):
  - opening a ghost from an eye, a list row, a header icon and the marked text;
  - NEXT, PREV with the ← key, ✕, Esc, and clicking the same eye to close;
  - wheel scrolling;
  - COPY MESSAGE. The clipboard was read back and matched `fix.message` exactly.
- **Console:** there were no console errors, warnings or exceptions from `lit.html` in any run. The only warnings seen came from `dark.html` (owned by step `dark`) after LIGHTS OFF navigated to it: SwiftShader "GPU stall due to ReadPixels".
- **States shot and checked by eye:**
  - arrival flicker; at rest; hover;
  - §4 open (plus a 2x zoom), next ghost (§5), copied, open from the list (§9), §9 open with the eye scrolled away (the tail fades out);
  - caught state (§4 and §9 set through `HC.caught`, then reload), a 3x zoom of a sewn slit, §4 caught with its stamp;
  - 1280x800 with a card open, 1920x1080 at rest and with a card open;
  - the lights-off moment;
  - 2x pixel density (checked during development).
- **Card fit:** checked for all 9 ghosts at 1440x900. The card scales with window height (0.87 at 1280x800, 1.06 at 1920x1080) and always stays inside the frame.
- **Problems found in screenshots and fixed:**
  - the masthead's sub-line overlapped the masthead;
  - the paper title wrapped onto two lines;
  - a pale shading band showed as an odd wedge on the paper (removed);
  - the right column was empty violet at rest (caption and list added);
  - full lime bands on all 9 quotes made the page heavy (changed to a low swipe at rest);
  - the balloon tail was clipped by the column;
  - the §6 card ran 40 px past the frame (spacing tightened);
  - a header line stuck out of the fix panel;
  - the wide-open eye's top lip was clipped, and its strength label touched the lip;
  - for §10 the tail crossed the fix panel (the tail now only reaches nearby eyes, and the paper may scroll a little past its end);
  - the highlights were misaligned after a resize while a card was open (the page now re-measures on resize and whenever the text reflows).
- **Performance (`perf.json`):**
  - The page's own work per frame is 0.3 to 1.2 ms while the eyes follow the cursor. The first version took 17.8 ms; the fix was the precomputed eyeball geometry and at most 4 eyeballs re-rendered per frame.
  - Chrome on this machine reports only SwiftShader (software GL), even with `HEADFUL=1`. There the page runs about 11 to 16 fps while the eyes move, but a 20 px div moving on a blank page only reaches about 39 fps. So I could not measure real-GPU smoothness here.

## Screenshots (`mockups/v1b/lit/shots/`)

| File | State |
|---|---|
| `final-01-arrive-flicker.png` | Lights coming on, eyes still shut |
| `final-02-rest.png` | Lights-on at rest |
| `final-03-hover-eye-3.png` | Hovering §3's eye: full band, name tag, list row lit |
| `final-04-open-4.png` | §4 open: card, balloon tail to the eye, pen highlight, red key underlines |
| `final-05-open-4-zoom.png` | 2x zoom of the eye, tail and caption |
| `final-06-next-5.png` | NEXT GHOST → §5 |
| `final-07-copied.png` | COPY MESSAGE → COPIED! |
| `final-08-open-9-from-list.png` | §9 opened from the list |
| `final-09-open-9-scrolled-away.png` | Card open, contract scrolled away: the tail fades out |
| `final-10-rest-2-caught.png` | §4 and §9 exorcised: sewn slits, filled header icons, "2 / 9 CAUGHT" |
| `final-11-stitched-zoom.png` | 3x zoom of a sewn-shut slit |
| `final-12-open-4-caught.png` | Exorcised ghost's card with the EXORCISED stamp |
| `final-13-w1280-open-8.png` | 1280x800, §8 open |
| `final-14-w1920-rest.png`, `final-15-w1920-open-6.png` | 1920x1080 |
| `final-16-lights-off-eyes-in-the-dark.png` | LIGHTS OFF: the room is dark, the eyes are still there |
| `iter-01-first-render-rest.png`, `iter-02-first-render-open-4.png` | First render, for comparison |

## Draft fix texts: need the owner's legal review

ASK FOR THIS, REWRITTEN CLAUSE and MESSAGE TO YOUR LANDLORD are shown exactly as written in `ghosts.js`. They are draft wording (`fix.draft: true`), listed in readable form in `ghosts.md`. The card marks them with a DRAFT WORDING tag and NOT LEGAL ADVICE. The page adds no legal text of its own. Its own UI lines are the caption above, "FOUND WORD FOR WORD IN THE CONTRACT", "9 GHOSTS FOUND", "THE GHOSTS WE FOUND" and "EXORCISED". None of them calls a clause illegal, void or unenforceable.

## Known weaknesses

- **Smoothness on a real GPU is unverified.** This machine has only software rendering (see Performance). Please check on your laptop that the eyes follow the mouse smoothly.
- **Every ghost here is the same kind of creature.** All nine are an eye in a torn slit, told apart only by iris colour, size and name. I could not coordinate with step `dark`, so the other 8 ghosts may look different on the dark page.
- **The header ghost icons are flat outline icons** (as in v1b). They are small UI counters, not ghost art.
- **Late clauses leave empty room below the paper.** For §9 and §10 the contract scrolls a little past its end so the clause can sit by the balloon, leaving violet room under the paper while that card is open.
- **Hover name tags can overlap.** When two flagged clauses are close (§7 and §8), the hover name tag can overlap the next eye. It only shows while hovering.
- **The resize fix is a workaround.** The real cause of the stale highlight positions after a resize was not found. The page now simply measures again (after a short delay, and whenever the text reflows).
- **Text gets small at 1280x800.** The card scales down there, so the message text is about 13.5 px.
- **Reading a fix here does not count as catching the ghost.** Only the dark page catches.
- **The lights-on flicker plays every time the page opens.** It is short, about 0.75 s.

## Open questions for the owner

1. **Margin markers:** do you like the "eye in a torn slit that watches you" as the lights-on ghost? Or should each trap type get its own creature?
2. **The list:** keep "THE GHOSTS WE FOUND" in the right column at rest? It is useful for working through the lease, but it adds a second panel to a screen you want sparse. Without it, the right side is empty violet until a ghost is opened.
3. **Catching:** should opening or reading a ghost's fix in lights-on count as catching it?
4. **Strength labels:** keep the STRONG / MEDIUM / WEAK words under every eye, or show them only on hover?
5. **Highlighter:** is the lime "slime" colour right, and the light swipe under the words at rest (full band only on hover or open)?
6. **Lights-off moment:** keep the eyes lingering in the dark for about 0.86 s before the dark page opens, or make it shorter?
7. **Copy button:** add a COPY button for the rewritten clause too?
8. **Wording across pages:** this page says "9 GHOSTS FOUND · n / 9 CAUGHT". The dark page (step `dark`) appears to use "GHOSTS n / 9" and "9 GHOSTS FOUND, MORE MAY HIDE". Should both pages use the same words?
9. **Legal review:** the fix texts need your legal review (see `ghosts.md`).

## Note for the Kiro write-up

This step ran as one of two parallel agents in a Kiro workflow (`wf_43ef0b1d3483ca86`), on top of a shared data step. It was driven and checked through Chrome DevTools Protocol scripts. I did not edit `docs/kiro-usage-log.md`; that is left to the orchestrator.
