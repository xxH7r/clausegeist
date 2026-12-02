---
inclusion: always
---
# Clausegeist: project rules

## Hackathon (Kiroween 2026)
- Category: Costume Contest. Deadline: December 4, 2026, 14:00 Pacific Time (Beijing December 5, 06:00). No late submissions.
- Only work done from October 30, 2026 counts. Do not bring in code from earlier projects without the owner's decision. Any pre-existing code beyond frameworks, libraries and starter templates must be disclosed.
- Scoring: five equal criteria, 20% each: Potential Impact, Technological Implementation (how well Kiro is used), Design, Innovation, Presentation. The category prize uses the same five.
- Submission in English: a public GitHub repo with an MIT license shown in the About section, a working app URL, a description, a demo video under 3 minutes on YouTube, and a write-up of how Kiro was used.

## Repository
- Repo root: G:\Kiroween2026.
- /.kiro (specs, hooks, steering, workflows) stays at the repo root and is never listed in .gitignore.
- Keep out of the repo: headless-browser profiles (mockups/_chrome_profile*) and third-party reference material (mockups/ref/aww, mockups/ref/dig).
- Every work file for this project stays inside G:\Kiroween2026, scratch files included. Tools may run from elsewhere, but their output goes here.

## Working with the owner
- At the start of a new session, read handoff.md in the repo root (current state, open questions, next steps). It is the owner's private working note: it stays on his computer and is not committed (.gitignore). Update it at the end of a session when the owner asks for a handoff.
- Talk to the owner in Simplified Chinese, in plain non-technical language. Give a Chinese gloss of English UI text in mockups.
- Follow the owner's lead on what to do next. Don't make schedules or push toward the next phase.
- Record decisions in these steering files as they are made.
- Ideas the owner wants to keep but has not decided on go in docs/ideas.md (what, why parked, what decides it).
- Log the Kiro features used (workflows, parallel agents, MCP, specs, hooks, property-based tests) in docs/kiro-usage-log.md for the Kiro write-up.
- Keep every workflow run as a work record in .kiro/workflow-runs/<date>-<label>/: a README with the brief, plan, results and the owner's verdict, plus each agent's own final report as a markdown file.
