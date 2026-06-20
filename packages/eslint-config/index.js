// @ts-check
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/**
 * Shared base ESLint flat config for all Candidate Edge TypeScript packages.
 *
 * Deliberately uses the non-type-checked `recommended` preset: full type safety
 * is enforced by `tsc` in the `typecheck` task, so ESLint stays fast and does not
 * require per-package `projectService` wiring. Formatting is owned by Prettier
 * (the `prettier` config disables all stylistic rules to avoid conflicts).
 *
 * @type {import("typescript-eslint").ConfigArray}
 */
export const base = tseslint.config(
  {
    name: 'candidate-edge/ignores',
    ignores: [
      '**/dist/**',
      '**/.next/**',
      '**/.turbo/**',
      '**/.sst/**',
      '**/coverage/**',
      '**/*.config.{js,cjs,mjs,ts}',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    name: 'candidate-edge/base',
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.node },
    },
    rules: {
      eqeqeq: ['error', 'smart'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-param-reassign': 'error',
      'object-shorthand': 'error',
      'prefer-const': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
    },
  },
  {
    name: 'candidate-edge/tests',
    files: ['**/*.{test,spec}.{ts,tsx}', '**/test/**'],
    rules: {
      'no-console': 'off',
    },
  },
  prettier,
);

export default base;
