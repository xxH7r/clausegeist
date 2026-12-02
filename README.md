# Clausegeist

**Find the ghosts in your fine print.**

Clausegeist turns a contract into a haunted house. Every clause that works against you comes back as a *wronged soul*: a
person who signed that kind of clause before, and now looks like what it did to them. Tap one and it tells you, in plain
words, what the clause means for you, then hands you the fix: what to ask for, a fairer rewrite and a message you can send.
Hold to exorcise it, and move on to the next.

**Live:** https://clausegeist.vercel.app · Built for Kiroween 2026 (Costume Contest) with Kiro.

> Not legal advice. Clausegeist can miss things or get them wrong. A clause with no ghost is not automatically safe: read every line.

## What it does

- **Two ways in.** A sample lease (precomputed, costs nothing to try) or your own contract: paste the text, and Gemini on
  Google Cloud scans it in a few seconds.
- **Eight wronged souls, one per trap type.** Money flowing out (*The Drained*), locks you in (*The Chained*), changes the
  rules on you (*The Rewritten*), puts the risk on you (*The Crushed*), takes your rights (*The Taken*), disputes stacked
  against you (*The Silenced*), hidden deadline (*The Expired*), vague on purpose (*The Fogged*). Each portrait carries its
  sign on the face or the frame, so you can tell them apart at coin size in the margin. All art is hand-written SVG.
- **Word for word, or it doesn't haunt.** Every ghost quotes the contract. The quote is checked against the text on the
  server and again in the browser; only punctuation and whitespace may differ. A ghost whose quote is not in the contract
  is dropped, so the model cannot invent a clause. Ghosts never call a clause illegal, void or unenforceable.
- **The fix fits the contract.** For something you can negotiate (a lease, a freelance deal): the change to ask for, a
  rewritten clause and a ready message. For take-it-or-leave-it terms (an app's terms of service): self-protection steps.
- **Haunting report.** After the last exorcism: the species you met, "N GHOSTS FOUND · n EXORCISED", copy all messages, and
  a haunting index from a fixed formula (never a number the model makes up).
- **Phones.** The contract fills the screen; ghosts open in a bottom sheet with the hold button under the ghost's words.
- **Privacy.** The text is used for the one scan request only. It is not stored and never written to the logs.

## How it works

```
site/            static site, no framework, no build step
  index.html     home (a 1950s horror-comic cover)
  paste.html     paste your contract
  contract.html  the contract, the scan, the ghosts, exorcise, report
  js/core.js     the rules shared by browser, API and tests: paragraph split, quote check, scan verifier, haunting index
  js/souls/      the eight wronged souls (SVG drawn in code)
api/scan.js      Vercel function: POST { text } -> Gemini 3.1 Flash-Lite (JSON schema) -> verified ghosts
api/_google.js   keyless Google Cloud access: Vercel OIDC -> Workload Identity Federation -> a Vertex-AI-User-only service account
tests/           node:test + fast-check property-based tests for core.js; UI step files for a headless-Chrome driver
mockups/         the design history: every visual direction we tried, including the rejected ones
.kiro/           steering (product, design and project rules), the spec, and the records of every Kiro workflow run
```

Haunting index = round(100 × (1 − e^(−S/8))), where S adds up the ghosts' strengths (weak 1, medium 2, strong 3).

## Run it locally

Requires Node 20+. The sample lease works with no setup:

```
npm install
npm test                 # property-based tests for the quote check and the index
node scripts/dev.mjs     # http://localhost:5173/
```

Scanning your own contract locally needs Google Cloud access: install the gcloud CLI, log in with an account that may use
Vertex AI in your project, and set `VERTEX_PROJECT` (and optionally `VERTEX_MODEL`, default `gemini-3.1-flash-lite`).
The dev server passes a short-lived `gcloud auth print-access-token` to the scan function.

## Deploy

Vercel, output directory `site`, no build. On Google Cloud: a service account with the Vertex AI User role, a Workload
Identity pool with an OIDC provider for your Vercel team (issuer `https://oidc.vercel.com/<team>`, audience
`https://vercel.com/<team>`), and `roles/iam.workloadIdentityUser` on the service account for your project's subjects.
Vercel environment variables: `GCP_PROJECT_NUMBER`, `GCP_WIF_POOL`, `GCP_WIF_PROVIDER`, `GCP_SERVICE_ACCOUNT`,
`VERTEX_PROJECT`, `VERTEX_LOCATION` (`global`), `VERTEX_MODEL`. No key file or secret is stored anywhere.

## Credits

Fonts from Google Fonts under the SIL Open Font License: Bangers, Comic Neue, Libre Caslon Text. The early 3D mockups use
three.js (MIT, `mockups/vendor/three.min.js`); the product does not. The sample lease and the example gym contract were
written for this demo. Everything else, including all artwork, was made for this project.

## License

MIT, see [LICENSE](LICENSE).
