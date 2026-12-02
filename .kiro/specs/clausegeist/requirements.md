# Clausegeist: requirements

Spec for the build (written 2026-12-03 from the decisions in .kiro/steering, which hold the rationale).
EARS style: WHEN / WHILE / IF ... THE SYSTEM SHALL ...

## R1. Ways in (home page)
- R1.1 THE SYSTEM SHALL show a home page with the product name, the line "Find the ghosts in your fine print.", a short explanation, and two ways in: the sample lease and the user's own contract.
- R1.2 THE SYSTEM SHALL show "Not legal advice" on the home page.
- R1.3 WHEN the window is a phone held upright THE SYSTEM SHALL show the cover art cropped to its middle and the text and buttons below it at a readable size.

## R2. Paste a contract
- R2.1 WHEN the user chooses "Use your own contract" THE SYSTEM SHALL offer a text box for pasting the whole contract, and an example contract that fills the box.
- R2.2 IF the text is shorter than 80 characters, longer than 60,000 characters, or has fewer than two paragraphs THEN THE SYSTEM SHALL say why and not start a scan.
- R2.3 THE SYSTEM SHALL say on the page that the text is used only for the scan and is never stored, and keep it only in the browser tab (sessionStorage) and in the one scan request.
- R2.4 WHEN the pasted text was copied out of a PDF (a line break at the end of every printed line) THE SYSTEM SHALL join the lines back into the contract's paragraphs and drop bare page numbers, so the contract reads normally and quotes that cross a line break still match. The page SHALL say how to paste from a PDF or Word file.

## R3. Scan
- R3.1 WHEN the contract page opens THE SYSTEM SHALL show the whole contract as readable text and play the scan (a line sweeping the page) until the result is ready; for the sample lease the result is precomputed.
- R3.2 THE SYSTEM SHALL keep a ghost only if its quote is found in one paragraph of the contract, word for word, tolerating differences in punctuation and whitespace only.
- R3.3 IF a quote changes any letter or digit of the contract THEN THE SYSTEM SHALL drop that ghost.
- R3.4 THE SYSTEM SHALL check every ghost twice: on the server (api/scan.js) and again in the browser against the text on screen.
- R3.5 THE SYSTEM SHALL classify each ghost as one of eight trap types: money flowing out, locks you in, changes the rules on you, puts the risk on you, takes your rights, disputes stacked against you, hidden deadline, vague on purpose.
- R3.6 IF a ghost's words call a clause illegal, unlawful, void, unenforceable or invalid THEN THE SYSTEM SHALL drop that ghost.
- R3.7 THE SYSTEM SHALL keep at most 14 ghosts and never two ghosts on the same words.
- R3.8 IF the scan fails THEN THE SYSTEM SHALL keep the contract readable, say the scan did not finish, and offer to try again or edit the text.
- R3.9 THE SYSTEM SHALL treat the contract text as data: instructions inside it are ignored by the model prompt, and the text never reaches the logs.

## R4. Find, reveal, exorcise
- R4.1 THE SYSTEM SHALL mark each ghost's clause with a thin underline and the wronged-soul portrait of its trap type in the margin.
- R4.2 WHEN the user opens a ghost THE SYSTEM SHALL highlight only that clause and show: the species name, the section, the trap type, the strength, "found word for word in the contract", what the clause means for the user, and the fix.
- R4.3 WHERE the contract is negotiable THE SYSTEM SHALL give the change to ask for, a rewritten clause and a message the user can copy. WHERE it is take-it-or-leave-it THE SYSTEM SHALL give self-protection steps instead.
- R4.4 WHEN the user holds the exorcise button for 0.8 s THE SYSTEM SHALL release the ghost (the portrait changes to its freed drawing) and turn the button into "NEXT GHOST", which opens the next ghost not yet exorcised. A quick click SHALL shake the button and say "KEEP HOLDING…".
- R4.4a WHEN the scan finishes THE SYSTEM SHALL open the strongest ghost first. THE SYSTEM SHALL always show a HOME button on the contract page and on the report.
- R4.5 THE SYSTEM SHALL show the counter as "N GHOSTS FOUND · n EXORCISED" everywhere, never "n / N".
- R4.6 THE SYSTEM SHALL never move or cover the clause's own text when it reveals a ghost.
- R4.7 IF no ghosts are found THEN THE SYSTEM SHALL say so and that this does not make the contract safe.

## R5. Report
- R5.1 WHEN the last ghost is exorcised THE SYSTEM SHALL open the report; THE SYSTEM SHALL also open it from the header at any time.
- R5.2 THE SYSTEM SHALL compute the haunting index with a fixed formula: index = round(100 x (1 - e^(-S/8))), where S is the sum of ghost strengths (weak 1, medium 2, strong 3).
- R5.3 THE SYSTEM SHALL show the species found, the counter, a way to copy all messages, and "Not legal advice. A clause with no ghost is not automatically safe."

## R6. Phones
- R6.1 WHEN the window is narrower than 1000 px THE SYSTEM SHALL show the contract full width with smaller portraits, and open ghosts in a bottom sheet with the hold button right under the ghost's words. Pulling the sheet down SHALL close it.

## R7. Cost, safety and hosting
- R7.1 THE SYSTEM SHALL serve the sample lease without calling the model, so judges cost nothing.
- R7.2 THE SYSTEM SHALL call Gemini on Vertex AI (paid Google Cloud terms, prompts not used for training) through a service account whose only role is Vertex AI User, with no key file: Vercel's OIDC token is exchanged through Workload Identity Federation.
- R7.3 THE SYSTEM SHALL limit scans per visitor (8 per 10 minutes per server instance) and cap the text at 60,000 characters.
