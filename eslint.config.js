import eslint from '@eslint/js'
import jestPlugin from 'eslint-plugin-jest'
import perfectionistPlugin from 'eslint-plugin-perfectionist'
import tseslint from 'typescript-eslint'

// A small subset of Malong's rules. Port more rules from Malong's
// eslint.config.js when the code needs them.
export default tseslint.config(
  {
    ignores: ['dist', 'coverage', 'node_modules'],
  },
  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  perfectionistPlugin.configs['recommended-natural'],
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    linterOptions: {
      reportUnusedDisableDirectives: 2,
    },
    rules: {
      'arrow-body-style': 'error',
      'func-style': 'error',
      'perfectionist/sort-imports': [
        'error',
        {
          newlinesBetween: 0,
          type: 'natural',
        },
      ],
      'prefer-arrow-callback': 'error',
    },
  },
  {
    files: ['test/**/*.ts'],
    ...jestPlugin.configs['flat/recommended'],
    rules: {
      ...jestPlugin.configs['flat/recommended'].rules,
      'jest/consistent-test-it': [
        'error',
        {
          fn: 'test',
          withinDescribe: 'test',
        },
      ],
      'jest/expect-expect': [
        'error',
        { assertFunctionNames: ['expect', 'expectGray'] },
      ],
    },
  },
)
