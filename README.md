# @webinargeek/color-utilities

Shared color themes for WebinarGeek projects. The themes follow [Material Design 3](https://m3.material.io/styles/color/system/overview). The package has:

- the default light and dark themes, also in high contrast
- functions that generate a custom theme from an accent color and a secondary color

Malong, the Rails app and the website use the same colors from this package.

## Install

The package is not on the npm registry. Install it from GitHub with a version range:

```json
"dependencies": {
  "@webinargeek/color-utilities": "github:WebinarGeek/color-utilities#semver:^0.1.0"
}
```

npm picks the newest tag that matches the range. The lockfile keeps the exact commit. The built files are in `dist/`, so you don't need a build step after you install.

## Usage

```ts
import {
  getCustomThemeColors,
  getDefaultThemeColors,
} from '@webinargeek/color-utilities'

getDefaultThemeColors({ theme: 'light' })
// { primary: '#0053d9', 'on-primary': '#ffffff', ... }

getCustomThemeColors({
  accentColor: '#E30613',
  secondaryColor: '#FF9D1F',
  theme: 'dark',
  applyExactThemeColors: false, // optional
  highContrast: false, // optional
})
```

`getThemeColors` picks the default or the custom theme from the theme settings.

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
- **Minor**: you add a token or a function, **or the generated colors change**. Users of our products see the change, so call it out in the changeset.
- **Patch**: a fix that doesn't change any color.

To release:

1. Add a changeset to each PR: `npm run changeset`.
2. To release, open a PR that runs `npm run release:version`. This updates `package.json` and `CHANGELOG.md` from the changesets.
3. Merge it. The release workflow creates the `vX.Y.Z` tag and the GitHub release.
4. Update the version range in the projects that use the package.
