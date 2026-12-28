import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
  { ignores: ['dist/**', '.vite-react-ssg-temp/**', '.build-cache/**', 'node_modules/**', 'public/**', '.migrate/**'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { react, 'react-hooks': reactHooks },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      // Standard "fetch on mount, setState in the effect/then()" is an
      // idiomatic, correct React pattern for a non-Suspense app like this
      // one — this newer rule flags it unconditionally, which would mean
      // rewriting every data-loading screen in the admin workspace around
      // Suspense/use() for no real behavior change. Turned off rather
      // than silencing it at dozens of call sites.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
];
