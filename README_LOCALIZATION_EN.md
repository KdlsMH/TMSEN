# Task Message Studio — English Localization

This project preserves the existing Korean requester and worker experience and adds a structurally identical English condition.

## Language-specific routes

- Korean: `/` or `/ko`
- English: `/en` or `/en/`

Worker links generated from the English requester route retain `/en/`, so the worker remains in the assigned English condition through the full pre-task → task → submission → post-task sequence.

## Build and parity validation

```text
node scripts/build-english.mjs
node scripts/validate-localization.mjs
```

The validation compares the Korean and English element hierarchy, IDs, classes, section/button/form-field counts, Task Type strategy mappings, survey evidence, three-before/three-after candidate counts, and 4–5 sentence final-message constraints.

## Deployment

Use the same Vercel, Supabase, and AI environment settings documented in `README_DEPLOY_KO.md`. The English model-generation endpoint is `/api/generate-motivation-en`; the existing Korean endpoint remains unchanged.
