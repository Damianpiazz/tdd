# Branch protection

The workflow in `.github/workflows/ci.yml` creates one status check named
`CI / CI` (workflow `CI`, job `CI`). It runs typecheck, lint, tests and the
production build for every pull request targeting `main`.

The workflow alone does not block merges. Configure GitHub once:

1. Go to **Settings → Branches → Branch protection rules / Rulesets**.
2. Add a rule for `main`.
3. Enable **Require a pull request before merging** (recommended: 1 approval).
4. Enable **Require status checks to pass before merging** and select
   `CI / CI`.
5. Enable **Require branches to be up to date before merging**.
6. Enable **Block force pushes** and **Block deletions**.

After that, a PR to `main` cannot be merged while CI is failing or pending.

If you enable a merge queue later, add this trigger to the workflow so the
required check also runs for merge groups:

```yaml
merge_group:
  types: [checks_requested]
  branches: [main]
```
