import config from '../../../jest.config.js';

export default {
  ...config,
  rootDir: '../../..',
  testMatch: ['<rootDir>/{apps,libs}/**/*.e2e-spec.ts'],
};
