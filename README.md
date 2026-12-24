# @webinargeek/color-utilities

Shared color themes for WebinarGeek projects. The themes follow [Material Design 3](https://m3.material.io/styles/color/system/overview). The package has:

- the default light and dark themes, also in high contrast
- custom themes, generated from an accent color and a secondary color

Malong, the Rails app and the website use the same colors from this package.

## Install

The package is not on the npm registry. Install it from GitHub with a version range:

```json
"dependencies": {
  "@webinargeek/color-utilities": "github:WebinarGeek/color-utilities#semver:^1.0.0"
}
```

npm picks the newest tag that matches the range. The lockfile keeps the exact commit. The built files are in `dist/`, so you don't need a build step after you install.

## Usage

```ts
import { getThemeColors } from '@webinargeek/color-utilities'

// Default theme
getThemeColors({ theme: 'light' })
// { primary: '#0053d9', 'on-primary': '#ffffff', ... }

// Custom theme
getThemeColors({
  customThemeEnabled: true,
  accentColor: '#E30613',
  secondaryColor: '#FF9D1F',
  theme: 'dark',
  applyExactThemeColors: false, // optional
  highContrast: false, // optional
})
```

Without `customThemeEnabled: true`, you get the default theme, also when you pass colors. A custom theme without an accent or secondary color uses the WebinarGeek color for it.

The default colors are also available as JSON, in `@webinargeek/color-utilities/default-themes.json`.

## Development

Use the Node version from `.tool-versions`.

```bash
npm install          # set NODE_ENV=development if your shell sets it to production
npm test             # Jest
npm run lint         # ESLint and TypeScript
npm run format:fix   # Prettier
npm run build        # builds dist/ with tsdown
```

Run `npm run build` and commit `dist/` with every change to `src/`. CI fails if `dist/` doesn't match the source.

## Versions and releases

We use [semver](https://semver.org/):

- **Major**: you remove or rename a color token, or a function changes in a way that breaks callers.
- **Minor**: you add a token or a function, **or the generated colors change**. Users of our products see the change, so call it out in the PR description.
- **Patch**: a fix that doesn't change any color.

To release:

1. Run `npm version <major|minor|patch> --no-git-tag-version` in your PR. This updates `package.json` and `package-lock.json`.
2. Merge the PR. The release workflow creates the `vX.Y.Z` tag and the GitHub release. GitHub writes the release notes from the merged PRs.
3. Update the version range in the projects that use the package.
