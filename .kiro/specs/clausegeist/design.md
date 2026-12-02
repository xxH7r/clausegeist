# Clausegeist: design

How the requirements (requirements.md) are built. Look and feel rules live in .kiro/steering/design.md.

## Shape
A static site (site/) plus one serverless function (api/scan.js) on Vercel. No framework and no build step: classic scripts
that also open from the file system, so every mockup and the product share code without a bundler.

```
site/index.html    home: 1440x900 comic cover scaled to the window; portrait phones get a cropped cover + #mob section
site/paste.html    paste box -> sessionStorage 'clausegeist.mine' -> contract.html?doc=mine
site/contract.html the contract, the scan, ghost card, exorcise, report
site/js/core.js    pure rules shared by browser, API and tests (UMD: window.CG / require)
site/js/store.js   window.HC: which document, its ghosts (HC.ready promise), exorcised set, counter wording
site/js/data/lease.js  the sample lease + its precomputed scan (same shape as the model's answer)
site/js/souls/*.js     the eight wronged-soul drawings (hand-written SVG): ghost(), portrait(), hero()
site/js/souls.js       trap type -> species, margin geometry
site/js/contract.js    page logic (from the v1b lights-on mockup)
api/scan.js        POST { text } -> Gemini (JSON schema) -> CG.verifyScan -> { kind, ghosts, dropped, model }
api/_google.js     access token: Vercel OIDC -> Google STS -> impersonate clausegeist-scan service account
scripts/dev.mjs    local server: site/ + /api/scan with a gcloud user token
tests/core.test.js node:test + fast-check property tests for core.js
```

## Data flow
1. Blocks: `CG.splitBlocks(text)` splits on blank lines (or single line breaks when a paste has almost none) and collapses
   whitespace. Text copied out of a PDF (a break at the end of every printed line) is recognised by its line widths
   (90th-percentile width <= 130 characters, at least 40% of lines near it, at least 35% ending mid-sentence); its lines
   are joined back into paragraphs, breaking at numbered clauses and bullets, after short lines, after headings in
   capitals, and after a finished sentence that opens a section or stops short of the width; bare page numbers are
   dropped. The page and the API call the same function on the same text, so block numbers agree. A pasted clause that
   starts with its own number ("2. Term", "Section 4") is labelled with that number (§2), otherwise by position (¶5).
2. The API numbers the blocks `[1] ... [n]` for the model and asks for JSON that follows a response schema
   (kind, ghosts[block, trap, level, quote, keys, says, ask, clause | steps]).
3. `CG.verifyScan(raw, blocks)` keeps a ghost only if:
   - its trap type is one of the eight;
   - `CG.locate(quote, block)` finds it: both strings are reduced to their letters and digits (any script, case kept) with a
     map back to the original positions; the reduced quote must occur in the reduced block (min. 12 letters/digits).
     The shown quote is always the contract's own text at that place, never the model's copy;
   - it does not overlap a ghost already kept in that block;
   - its words contain no legal verdict (illegal, unlawful, void, unenforceable, invalid).
   It caps the list at 14 and sorts by position.
4. The browser checks again: `blocks[b].slice(start, end) === quote`, or the ghost is not shown.

## Haunting index
`round(100 * (1 - exp(-S / 8)))`, S = sum of strengths. 0 ghosts -> 0; one strong ghost -> 31; the sample lease (11 clauses,
10 ghosts, S = 21) -> 93. Labels: lightly haunted < 35, haunted < 65, badly haunted < 85, possessed.

## Model
Gemini 3.1 Flash-Lite on Vertex AI, location `global`, temperature 0.2, JSON response schema. Chosen after trying the same
gym contract on Flash-Lite (about 4 s, 6 ghosts) and 3.8 Flash (about 25-28 s, 7 ghosts, similar wording): the speed matters
more for a judge trying it. `VERTEX_MODEL` / `VERTEX_THINKING` switch it without code changes.

## Access without keys
The Google Cloud project does not allow service-account key files. So the function uses Workload Identity Federation:
Vercel issues a short-lived OIDC token per request (header `x-vercel-oidc-token`); Google's Security Token Service
exchanges it for a federated token, which impersonates a dedicated service account whose only role is Vertex AI User.
Nothing secret is stored in Vercel.

## Contract page states
`phase`: scan (sweep repeats while the result is pending; the precomputed sample skips straight to the last sweep) -> ready
(portraits pop in as the last sweep passes them, then the strongest ghost opens) or error.
Exorcise: pointer down on the button starts a 0.8 s ring; pointer up, cancel or leaving cancels it (a release before 0.8 s
shakes the button and shows "KEEP HOLDING…"); Space/Enter held does the same for keyboards. On release: the portrait switches
to its freed drawing, "BEGONE!" pops, and the button becomes "NEXT GHOST" (`data-mode` hold -> next). Nothing moves on by
itself, except that after the last ghost the report opens. With no card open, the intro offers NEXT GHOST, or SEE THE REPORT
and HOME once all are exorcised.

## Phones and narrow windows
Below 1000 px: `body.m`; portraits drawn at 0.6 scale (placement maths uses the same factor); the right column becomes a
bottom sheet moved into <body> so the panel's clip-path cannot cut it (at most 680 px wide, centred); the hold button is
moved under the balloon; the page leaves room below the last clause equal to the sheet's height; pulling the sheet down
more than 90 px from its top closes it. From 1000 px up, the paper and card column shrink to fit (the paper first).

## Testing
- Property-based (fast-check): exact quotes are found; punctuation/whitespace noise still finds the same span; one changed
  letter or digit is rejected; verifyScan never keeps an invented or overlapping quote; the index formula is bounded and
  monotonic; splitting is stable; the three test contracts hard-wrapped at any width from 55 to 110 characters, with or
  without blank lines, CRLF and page numbers inserted anywhere, split back into exactly the original paragraphs, and one
  paragraph per line is never joined.
- Real PDFs: tmp-only check that prints each test contract to PDF with headless Chrome (two page layouts), reads the text
  back with pdf.js the way a viewer copies it, and compares the split (all six match).
- The sample lease's precomputed scan runs through the same verifier in the tests, and must show all eight species.
- UI: scripts/cdp.mjs drives headless Chrome with JSON step files (tests/ui/*.json) at 1440x900 and 390x844 and captures
  console errors.
