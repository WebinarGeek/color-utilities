# AGENTS.md

Guidance for AI agents that work in this repository.

## Overview

`@webinargeek/color-utilities` holds WebinarGeek's color themes:

- the default light and dark themes, also in high contrast
- custom themes, generated from an accent color and a secondary color with `@material/material-color-utilities`

The code comes from Malong (`src/shared/themes/` in `WebinarGeek/malong`). Keep the output the same as Malong's unless a change is intended. Generated colors that change are visible to users.

## Commands

- `npm test`: Jest unit tests
- `npm run lint`: ESLint and TypeScript
- `npm run format:fix`: Prettier
- `npm run build`: builds `dist/` with tsdown

## Rules

- Consumers install this package from GitHub. They use the committed `dist/` folder, so run `npm run build` and include `dist/` in every change to `src/`.
- `@material/material-color-utilities` stays in `devDependencies`, so tsdown bundles it into `dist/`.
- Update the version (`npm version <major|minor|patch> --no-git-tag-version`) in every PR that changes the package. Follow the semver rules in `README.md`. Without a new version, there is no release.
- Tests use `test()`, not `it()`. Match text with strings, not with regex.
- Never commit or push to `main`. Use a branch and a PR.
- Never use `git add .`. Stage only the files that belong to the change.

## Writing style

Many people on the team are not native English speakers. Write comments, commit messages and PR descriptions in simplified English:

- Short sentences, with one idea per sentence.
- Common words: "use", not "utilize".
- Active voice and present tense.
- Explain why code exists, not what it does.
