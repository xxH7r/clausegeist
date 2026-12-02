# Workflow plan as run by Kiro (wf_7f7cb2ddfc97ddca)

Exported on 2026-12-03 from Kiro's workflow inspector. Status: completed.

Started from a task brief (`run_workflow` with a prompt). Kiro's workflow-creator agent designed the plan below, the
owner approved it, and three design agents ran at the same time, each on its own direction.

```
sequence wf_7f7cb2ddfc97ddca
  step create-workflow        agent wf-workflow-creator   -> "Plan accepted: ghost-species-setting-sheets"
  parallel species-directions join allSettled
    step species-a            agent wf-coder  model claude-opus-5.5  effort xhigh   (A: eye family, report species-a.md)
    step species-b            agent wf-coder  model claude-opus-5.5  effort xhigh   (B: eight distinct, report species-b.md)
    step species-c            agent wf-coder  model claude-opus-5.5  effort xhigh   (C: green-eye family, report species-c.md)
```

Mid-run course correction: the owner dropped the flashlight and the lights-off page while the agents were working; the
orchestrator messaged all three running step sessions with the new rule, and every sheet was redone for the lit page
without restarting the run. Agent B built an in-code readability check (no ghost effect may touch the letters of the
flagged clause) and fixed the panels that failed it.
The brief, results and the owner's verdict are in README.md; each agent's own report is in this folder.
