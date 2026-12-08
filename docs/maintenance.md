# Dependency maintenance

Dependabot checks npm packages on Mondays at 09:00 and GitHub Actions at 09:15,
Europe/Madrid. npm patches are grouped; minor Astro and Tailwind updates have
separate groups. Major updates remain individual pull requests.

Only the configured Dependabot patch groups are merged automatically, including
`npm-security-patches` and `actions-security-patches`. The branch name template
preserves the group name so the workflow can distinguish patch-only security
updates from other security fixes. For GitHub to open security update PRs,
Dependabot alerts and security updates must be enabled in repository settings. After a successful PR check, the merge workflow verifies
the same-repository Dependabot PR and signed head commit. It never checks out PR
code. It requires both `build` and `dependency-review` before squash-merging the
exact head and starting the Pages deployment. Minor and major updates still
need manual review.

The `build` check runs `npm ci`, `astro check`, the production build and one Chromium smoke test for
the mobile navigation. After deployment, HTTP checks verify the published home
page, linked CSS, and sitemap without installing a browser. A failed check flags
the deployment workflow; it does not roll back automatically.

## Repository setting

The ruleset for `main` must require `build` and `dependency-review`, including an
up-to-date branch. Keep these names stable when editing the workflows. The
automation refuses to merge if these required checks are absent. Do not add a
bypass for GitHub Actions.

## Review an update

1. Read the dependency changes and release/migration notes for minor or major
   updates, especially Astro, TypeScript and Tailwind.
2. Update the PR branch from `main` when GitHub requests it. Dependabot normally
   rebases its PRs automatically; an existing PR can also be rebased from GitHub.
3. Wait for both required checks on the updated branch before merging.
4. Check the Pages deployment, including its final `verify` job.

Do not bypass a failing install with `--force` or `--legacy-peer-deps`. A major
update can stay open while waiting for compatible upstream packages.

## Deferred migration

TypeScript 7.0.2 is intentionally deferred: the latest stable `@astrojs/check`
(0.9.12, checked on 2026-11-21) declares `typescript: ^5.0.0 || ^6.0.0` as its
peer dependency. PR #105 should be revisited when upstream supports TypeScript 7.

Actions are pinned to release commit SHAs with version comments so Dependabot
can propose and validate future changes instead of silently following a major tag.

For local verification (Node version in `.nvmrc`):

```sh
nvm use
npm ci
npm run build
npx playwright install chromium
npm run test:smoke
```
