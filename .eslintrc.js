module.exports = {
  root: true,
  extends: ['eslint:recommended'],
  env: {
    node: true,
    es6: true,
  },
  parserOptions: {
    ecmaVersion: 2018,
    sourceType: 'module',
  },
  ignorePatterns: ['node_modules/', 'babel.config.js'],
  rules: {
    'no-unused-vars': 'warn',
    'no-console': 'warn',
  },
};
