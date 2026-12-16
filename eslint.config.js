// @ts-check

const { createLintConfig } = require('@openedx/frontend-base/tools');

module.exports = createLintConfig(
  {
    files: [
      'src/**/*',
      'site.config.*',
    ],
  },
  {
    ignores: [
      'coverage/*',
      'dist/*',
      'documentation/*',
      'node_modules/*',
      '**/__mocks__/*',
      '**/__snapshots__/*',
      'src/i18n/messages.ts',
      'src/i18n/messages.d.ts',
      'src/i18n/messages/**',
    ],
  },
);
