/** @type {import('jest').Config} */
export default {
  coverageDirectory: './coverage',
  moduleFileExtensions: ['js', 'mjs', 'ts', 'json'],
  rootDir: './',
  testEnvironment: 'node',
  testRegex: '^.*test/.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'babel-jest',
    '^.+\\.mjs$': 'babel-jest',
  },
  // @material/material-color-utilities is ESM only, so Jest has to transform it
  transformIgnorePatterns: ['node_modules/(?!@material/)'],
}
