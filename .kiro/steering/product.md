---
inclusion: always
---
# Clausegeist: product

Clausegeist turns a contract into a haunted house. Trap clauses are ghosts. The user finds them, sees what each one really means in plain words, and gets a fix. Built for Kiroween 2026, Costume Contest category.

## Name
- **Clausegeist** (clause + poltergeist). Subtitle: "Find the ghosts in your fine print."
- Working name until 2026-11-27: Haunted Contract. Early mockups still show it; the repo folder name did not change.

## The moment that matters
- The product's value is the moment the user realises "this clause is a trap" or "so that is what this sentence means". Both are the same moment: the user understands the contract.
- Spend the best design, motion and sound on this moment (the reveal). Everything else supports it.

## Usefulness comes first
- Never trade real usefulness for a visual effect. Design is one fifth of the score; impact is another fifth.
- The model can be wrong about law, so the interface must not vouch for it:
  - Unflagged text is not "safe". Never hide or black out unflagged text; keep it readable.
  - Say "N ghosts found", never "all ghosts" or "this contract is safe".
  - The whole contract is always readable on screen.
- Ghosts say what the clause means for the user and what to ask for. They never call a clause "illegal", "void" or "unenforceable".
- Always show "Not legal advice".

## One readable view
- There is no lights-off mode. The contract is always shown fully lit and readable, with flagged clauses marked in the margin. Finding ghosts, the reveal, reading fixes and copying messages all happen on this one view.
- The haunted feel comes from the ghosts, their reveal, the comic look, motion and sound, not from darkness. (A flashlight over a dark page was tried and dropped: for reviewing a contract it put the effect ahead of the job.)

## Detection
- Detect 8 universal trap types, not per contract type: money flowing out; lock-in; one-sided rule changes; risk shifted to you; taking your rights, content, data or IP; disputes stacked against you (arbitration, far venue, class-action waiver); hidden deadlines; deliberate vagueness.
- Every flagged clause is quoted verbatim, and the quote is checked against the contract text. Matching tolerates differences in punctuation and whitespace only. A ghost whose quote does not match is dropped. This is a property-based test target.
- The haunting index on the report comes from a fixed formula, not a score the model makes up.
- The number of ghosts follows the contract: as many as the analysis finds, from zero to many. Every screen must work for any count, and zero found must still not read as "safe".

## Exorcise (the fix)
- Negotiable contracts (e.g. a lease): the change to ask for, a rewritten clause, and a message the user can send.
- Take-it-or-leave-it terms (e.g. an app's terms of service): self-protection steps instead, such as an opt-out window or turning off auto-renew.
- Exorcising is one gesture for every ghost: a short hold (under one second), the same on desktop and mobile.

## Scope of this version
- In: home page -> paste page -> contract page (the scan plays there) -> reveal -> exorcise -> report after the last ghost (and from the header at any time); phones; "Use your own contract" as pasted text, scanned by the model.
- Ghosts use species names only (THE CHAINED, THE DRAINED, ...), and speak about the user ("you"), not in the first person.
- The sample lease includes one clause of each of the 8 trap types, so every species appears in the demo.
- Later: a second demo contract (a real app's terms of service), the long-contract "haunted map", a different reveal action for each species, file upload.

## Other agreed points
- The ghost count is shown up front.
- Catching all found ghosts leads to a report with a haunting index. The report contains no contract text.
- Privacy: contracts are used only for the analysis and are not stored. Say so on screen.
- Mobile is a main target: the user scrolls the readable contract, taps a ghost to reveal it, and details open in a bottom sheet. No tilt sensor.
- Demo contracts (English): a sample US lease written by us and labelled "sample"; an example gym membership written by us.
- Sample results are precomputed, so judges cost nothing. Only pasted contracts call the model, with a length cap and a per-visitor rate limit.
- Model: Gemini 3.1 Flash-Lite on Google Cloud Vertex AI. Paid Cloud terms, under which prompts are not used to train models; the "never stored" promise needs that.
- Hosting: Vercel.
