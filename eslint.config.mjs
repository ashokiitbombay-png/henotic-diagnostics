import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      // Legacy stylistic/compiler rules downgraded to warn so correctness, Core Web Vitals,
      // hooks ordering, and jsx-a11y rules stay strictly enforced as errors.
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'react/no-unescaped-entities': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'current/**',
    '.live-releases/**',
    'next-env.d.ts',
    'payload-cms/**',
    'public/**',
    'playwright-report/**',
    'test-results/**',
    'data/**',
  ]),
]);

export default eslintConfig;
