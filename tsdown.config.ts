import { defineConfig } from 'tsdown'

// Builds ESM for bundlers and CommonJS for Jest setups that don't transform
// node_modules. Packages in devDependencies get bundled into dist, so
// consumers don't install @material/material-color-utilities themselves.
export default defineConfig({
  clean: true,
  dts: true,
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  platform: 'neutral',
})
