import eslintConfigNext from 'eslint-config-next'

export default [
  ...eslintConfigNext,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'react/no-unescaped-entities': 'off',
    },
  },
]