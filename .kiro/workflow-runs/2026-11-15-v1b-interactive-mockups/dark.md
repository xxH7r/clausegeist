# Step `dark`: lights-off page (v1b comic look)

Agent report for workflow `wf_43ef0b1d3483ca86`, step `dark`.

## What was built

`mockups/v1b/dark.html` is the interactive lights-off screen in the v1b American horror-comic look. It runs from `file://` with classic scripts only and needs no server or build step. All art is drawn in code: one WebGL2 shader, 2D canvases and SVG. There are no image files and no third-party art. Fonts come from Google Fonts (Bangers, Comic Neue, Libre Caslon Text), loaded with `display=block`.

What is on screen, and nothing else:
- The header: the counter `GHOSTS n / 9` with nine ghost icons, the "HAUNTED CONTRACT" masthead, and the LIGHTS ON button.
- The lease sheet in the dark, with the flashlight beam.
- The ghost's balloon, one name caption and the HOLD TO EXORCISE badge. These show only while a ghost is lit.
- A small disclaimer plate at the bottom right: `NOT LEGAL ADVICE · SAMPLE LEASE · 9 GHOSTS FOUND, MORE MAY HIDE`.
- A red `SAMPLE / WRITTEN FOR THIS DEMO` rubber stamp printed on the sheet.

### Look
- **Darkness** is drawn as flat cel bands, not hatching. The room is near-black violet with a vignette. Paper in the dark band turns deep violet and its ink turns pale lavender, so every line of the contract stays faintly readable.
- **The beam** replaces the lumpy light pool of v1b.png. It is a smooth ellipse cast from a virtual lamp below the screen. Its parts, from the centre out: a warm hot spot, a black keyline, a thin halftone-dot ring in the penumbra, then the dark band. It follows the cursor on a damped spring, so it has weight without overshooting.
- **Intro, about 1.25 s:** the room light is on, flickers off, and the flashlight clicks on.
- **Hints:** each uncaught ghost has a pair of acid-green glowing eyes in the right margin of the sheet. They blink, glance toward the beam, and hide while their ghost is lit. They also act as cold-spot hints. When a ghost is lit from far left, the beam is pulled slightly toward it so its margin tear stays visible.

### §4 full sequence (THE LEECH)
1. The light reaches §4. An eyelid-shaped tear rips open between the quote lines with a "RRRIP!" SFX word. The text is pushed aside around the tear, never covered.
2. A shaded comic eyeball inside the tear darts around, then locks onto the cursor. It glows faintly by itself in the dark.
3. A yellow highlighter sweeps the quote in reading order, and red wavy lines underline the key phrases. The balloon ("Move out, and you'll never see your $4,300 deposit again.") and the name caption (THE LEECH · §4 · MONEY FLOWING OUT · STRONG · ✓ FOUND WORD FOR WORD IN THE CONTRACT) appear.
4. The cursor itself is the HOLD TO EXORCISE badge. It slides aside so it never covers the eye. Holding for 1.1 s fills a red progress ring, the text shivers and the pupil widens. A short click does nothing.
5. On completion a big ink splat bursts and an ink curtain pours down over the right column. The ghost is caught under the ink: a red CAUGHT ghost stamp appears in the sheet margin, the counter bumps to `1 / 9` and its icon fills in.
6. The curtain pulls back up with a wet sheen and reveals the fix card: ASK FOR THIS / REWRITTEN CLAUSE / MESSAGE TO YOUR LANDLORD, with COPY MESSAGE and KEEP HUNTING buttons, and the footer `DRAFT WORDING FOR REVIEW · NOT LEGAL ADVICE`. The splat shrinks and moves onto the stamp.

### The other 8 ghosts (§2, 3, 5, 6, 7, 8, 9, 10)
They use the same flow in a simpler form:
- A small tear with an eye opens in the margin next to the clause, and the SFX word appears.
- The quote gets the highlighter sweep and the key-phrase underlines.
- The balloon, the caption and the badge appear, and the user holds to exorcise.
- A smaller ink splat bursts, the card pops in, and the counter goes up.

## Files

All new and inside `mockups/v1b/`:

| File | Role |
|---|---|
| `dark.html` | Page shell. Loads `../lease.js`, `ghosts.js`, then the `dark/` scripts in order. |
| `dark/dark.css` | Header, masthead, stage frame, disclaimer and fix card styles (includes `.compact` for short panels). |
| `dark/lib.js` | Copy of `comic/lib.js` (palette, fonts, seeded random, wobbly shapes). |
| `dark/paper.js` | Lays out the lease and draws the paper, shadow and highlight mask at device resolution (`window.Paper`). |
| `dark/gl.js` | The WebGL2 shader: room, paper, beam, cel bands, halftone ring, tears and per-pixel shaded eyeball (`window.Scene`). |
| `dark/eyeov.js` | Veins and highlight overlay for the eyeball. |
| `dark/ui.js` | Canvas UI: hint eyes, SFX word, balloon, caption, badge with ring, splats, ink curtain (`window.UI`). |
| `dark/fix.js` | Fix card HTML and copy-to-clipboard (`window.Fix`). |
| `dark/main.js` | State machine, beam spring, intro, hold timing, exorcise, ink, scroll, counter, `?reset`. |
| `dark/tools/cdp.mjs` | CDP test driver (port 9334, own Chrome profile, only kills its own Chrome). |
| `dark/tools/s-*.json` | Test scripts: `s-main`, `s-intro`, `s-size`, `s-eye`, `s-perf`, `s-where`. |
| `dark/shots/*.png` | Screenshots from the final runs. |

Read only: `v1b/ghosts.js` and `mockups/lease.js`. I did not touch `lit.html`, `v1b/lit/` or anything in `mockups/comic/`. `G:\Kiroween2026` is not a git repository yet, so nothing was committed.

## How to open and what to try

Double-click `mockups/v1b/dark.html`. It needs Chrome or Edge with WebGL2, and an internet connection for the fonts.

1. Watch the intro: the room light flickers off and the flashlight clicks on.
2. Move the mouse. The beam follows with a little weight, and the contract stays faintly readable outside the beam.
3. Follow the green eyes in the right margin. Each pair marks one uncaught ghost.
4. Light §4 SECURITY DEPOSIT (middle of the sheet). The eyelid tears open, the eye wakes up and then follows the cursor. Move around and watch it.
5. Press and hold for about 1.1 s on the clause. The ring fills, the ink splashes and pours down, and the counter goes to 1 / 9.
6. Read the fix card. Click COPY MESSAGE and paste it somewhere to check. Click KEEP HUNTING, press Esc, or click the sheet to close it.
7. Try the other ghosts, for example §2 TERM AND RENEWAL. Light a clause and then move away: the ghost hides again after about 0.6 s. A quick click does not exorcise.
8. Scroll with the wheel to reach §7–§10 lower on the sheet.
9. Click LIGHTS ON. It goes to `lit.html` in the same tab, and caught ghosts are kept.
10. Add `?reset` to the URL (`dark.html?reset`) to clear the caught list and start over.

## What was tested and how

I drove the page with the Chrome DevTools Protocol (`dark/tools/cdp.mjs`), using a separate Chrome profile (`mockups/_chrome_profile_v1b_dark`, which must stay out of the repo) on port 9334. Look and timing checks ran in windowed mode on the real GPU (ANGLE D3D11, NVIDIA RTX 3060 Laptop), with the window placed off-screen. Layout-only checks can run headless with SwiftShader. Every run printed the page's console errors, warnings and exceptions. The final runs all reported `PAGE LOGS: none`.

Final results:
- **Full flow at 1440x900** (`s-main.json`):
  - After §4 the state was `caught ["4"]`, counter `1 / 9`, card open.
  - After §2 it was `caught ["2","4"]`, counter `2 / 9`.
  - LIGHTS ON went to `lit.html` with `caught ["2","4"]` kept.
- **Persistence and edge cases** (`s-intro.json`):
  - A ghost caught before navigating was still caught after reloading `dark.html` without `?reset` (`1 / 9`).
  - A short click on §3 left it active but not caught.
  - Moving the light away set the active ghost back to none.
- **Verbatim quotes:** all 9 ghosts were found in the lease text (`ghosts.js` logs a warning and drops a ghost when its quote does not match, and no warning appeared). `where()` returned screen positions for all 9.
- **Sizes** (`s-size.json`): 1280x800, 1920x1080, and 1440x900 at device pixel ratio 1.5.
  - At every size the fix card stayed inside the stage. At 1280 the card spans x 801–1236 inside a stage of 22–1258.
  - The counter (ends at x 394) never meets the masthead (starts at x 435 at 1280).
  - The text stayed sharp at DPR 1.5.
- **Frame timing** (`s-perf.json`, 399 frames with the beam moving and §2 and §4 activated):
  - Median frame interval 6.1 ms, p95 6.2 ms, which matches the 165 Hz display.
  - The two worst frames were 11.9 and 12.1 ms, each a single skipped frame.
  - Activating a ghost (uploading the mask and eye overlay) costs 4.8–8.9 ms.
- **Cleanup:** after each run no Chrome with the `_chrome_profile_v1b_dark` profile was left running.

Following the orchestrator's note, `cdp.mjs` now also passes `--hide-crash-restore-bubble --disable-features=Translate,TranslateUI --no-default-browser-check`, so windowed runs no longer show the "restore pages" bubble or the translate offer. A headless run after the change worked.

## Screenshots

All in `mockups/v1b/dark/shots/`:

| Shot | What it shows |
|---|---|
| `intro-a-room-light.png`, `intro-b-dark.png`, `intro-c-beam-on.png` | Intro: room lit, lights off, flashlight on. |
| `gpu-01-rest.png` | At rest, before the mouse moves. |
| `gpu-02-hint.png`, `gpu-02z-hint-zoom.png` | Green hint eyes in the margin. |
| `gpu-03a-c4-rip.png`, `gpu-03b-c4-reveal.png`, `gpu-03c-c4-settled.png` | §4 tear opening, reveal, settled. |
| `gpu-04-c4-eye-follows.png`, `gpu-04z-eye-zoom.png`, `eye-left/up/downright.png` | The eye following the cursor. |
| `gpu-05-mid-hold.png` | Holding: progress ring half full, text shivers. |
| `gpu-06-ink.png`, `gpu-06b-ink-pullback.png` | Ink splat and the curtain pulling back. |
| `gpu-07-fix.png` | §4 fix card, counter 1 / 9. |
| `gpu-08-c2-lit.png`, `gpu-09-ink-small.png`, `gpu-10-fix2-counter.png` | §2 simpler flow, counter 2 / 9. |
| `gpu-11-c5-far-left.png` | §5 lit from far left; its margin eye still shows. |
| `gpu-12-scrolled.png` | Scrolled to the lower clauses. |
| `intro-d-left-ghost.png` | Light moved off a ghost; it hides again. |
| `s1280-c4/fix.png`, `s1920-c4/fix.png`, `s1440dpr15-c4/fix.png` | Size and DPR checks. |

## Known weaknesses

- **WebGL2 is required.** Without it the sheet does not render, and there is no 2D fallback.
- **Custom scroll.** The page scrolls by mouse wheel only, inside the stage. Scrollbar dragging and touch scrolling are not built (mobile is out of scope for this mockup).
- **Only §4 has the big eyelid tear.** The other ghosts get a small margin tear by design, but up close they look alike.
- **Activation cost.** Lighting a ghost uploads two textures (5–9 ms). On the test laptop this costs at most one frame. Slower machines may show a small hitch.
- **Canvas text.** The balloon, caption and badge are drawn on canvas, so that text cannot be selected or read by screen readers. The contract itself is also a canvas texture, so it cannot be selected here either (the lit view is meant for that). The fix card is real HTML and can be selected.
- **Keyboard.** The beam follows only the mouse. A keyboard user can reach LIGHTS ON and the card buttons but cannot hunt ghosts in this view.
- **Fonts need the network.** If Google Fonts fails, the canvas falls back to system fonts and loses the comic look.

## Questions for the owner (待定问题)

1. **Hint style:** are the green glowing eyes in the margin the right hint, or would you prefer a cold-spot frost or detector signal? (提示方式：页边绿眼睛合适吗？)
2. **Darkness level:** the dark band is now much darker than v1b.png, and the text is still faintly readable. Should it be darker or lighter? (黑暗程度合适吗？)
3. **Hold length:** 1.1 s. Should it be longer for drama or shorter for speed? (长按时长 1.1 秒合适吗？)
4. **Ink:** §4 uses a splat plus an ink curtain that pours down and pulls back to reveal the card. The others use a splat plus a pop-in card. Should every ghost get the curtain, or is it kept for the first catch? (墨水帘子要不要每个鬼都用？)

## Draft wording flagged

All fix texts on the cards (ASK FOR THIS, REWRITTEN CLAUSE, MESSAGE TO YOUR LANDLORD) come unchanged from `v1b/ghosts.js`. Every one is marked `draft: true` there and is a draft waiting for the owner's legal review. It is not legal advice. The card footer says so on screen: `DRAFT WORDING FOR REVIEW · NOT LEGAL ADVICE`. The ghosts' balloon lines also come unchanged from `ghosts.js`. None of the text this page adds says "illegal", "void", "unenforceable", "all ghosts" or "safe".

## Notes on `ghosts.js`

No problems found. The page uses `HC.ghosts` (number, name, type, strength, quote with offsets, key phrases, balloon text, SFX, fix) and the `HC.caught` store, which keeps caught ghosts in `sessionStorage` for the tab. All 9 quotes matched the lease verbatim. The key phrases sit inside their quotes, so the underlines landed where expected.
