// ESLint flat config. Layer boundaries follow docs/process/CODE_STANDARDS.md §2 (the import table).
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import boundaries from 'eslint-plugin-boundaries';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Source layers and the layers each one may import. Keep in sync with CODE_STANDARDS §2. */
const LAYER_IMPORTS = {
  shared: [],
  contracts: ['shared'],
  domain: ['shared'],
  content: ['domain', 'shared'],
  application: ['domain', 'content', 'contracts', 'shared'],
  infrastructure: ['application', 'domain', 'contracts', 'shared'],
  presentation: ['application', 'domain', 'content', 'contracts', 'shared'],
  mocks: ['contracts', 'shared'],
  testing: ['application', 'domain', 'shared'],
  app: [
    'shared',
    'contracts',
    'domain',
    'content',
    'application',
    'infrastructure',
    'presentation',
    'mocks',
    'testing',
  ],
};

const LAYERS = Object.keys(LAYER_IMPORTS);

/** Rules (pure, deterministic) may not reach the browser, wall clock or unseeded randomness. */
const PURE_LAYER_GLOBALS = [
  'window',
  'document',
  'navigator',
  'localStorage',
  'sessionStorage',
  'performance',
  'fetch',
];
const PURE_LAYER_PROPERTIES = [
  { object: 'Math', property: 'random', message: 'Inject a seeded random source (shared/random).' },
  { object: 'Date', property: 'now', message: 'Inject a clock (application ports).' },
];

export default tseslint.config(
  {
    ignores: [
      'dist',
      'node_modules',
      'public',
      'assets',
      'graphify-out',
      'playwright-report',
      'test-results',
      'docs/reports',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    },
  },
  {
    files: ['**/*.{js,mjs}'],
    ...tseslint.configs.disableTypeChecked,
    languageOptions: {
      ...tseslint.configs.disableTypeChecked.languageOptions,
      globals: globals.node,
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: {
      boundaries,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    settings: {
      'boundaries/elements': LAYERS.map((layer) => ({ type: layer, pattern: `src/${layer}` })),
      'import/resolver': { typescript: { project: './tsconfig.app.json' } },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['error', { allowConstantExport: true }],
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: LAYERS.map((layer) => ({
            from: { element: { type: layer } },
            allow: { to: { element: { types: [layer, ...LAYER_IMPORTS[layer]] } } },
          })),
          message:
            'Layer "{{ from.element.types.[0] }}" may not import "{{ to.element.types.[0] }}" (docs/process/CODE_STANDARDS.md §2).',
        },
      ],
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
    },
  },
  {
    // Tests sit outside the production import graph and may use any layer to build realistic
    // fixtures (for example the default gameplay config in a domain test).
    files: ['src/**/*.test.{ts,tsx}'],
    rules: { 'boundaries/dependencies': 'off' },
  },
  {
    files: ['src/{shared,contracts,domain,content}/**/*.ts'],
    ignores: ['**/*.test.ts'],
    rules: {
      'no-restricted-globals': ['error', ...PURE_LAYER_GLOBALS],
      'no-restricted-properties': ['error', ...PURE_LAYER_PROPERTIES],
    },
  },
  {
    files: ['e2e/**/*.ts', '*.config.ts'],
    languageOptions: { globals: globals.node },
  },
  prettier,
);
