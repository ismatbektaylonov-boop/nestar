import { createDefaultEsmPreset, pathsToModuleNameMapper } from 'ts-jest';
import tsconfig from './tsconfig.json' with { type: 'json' };

export default {
  ...createDefaultEsmPreset({ tsconfig: './tsconfig.spec.json' }),
  testEnvironment: 'node',
  testMatch: ['<rootDir>/{apps,libs}/**/*.spec.ts'],
  moduleNameMapper: pathsToModuleNameMapper(
    tsconfig.compilerOptions.paths ?? {},
    {
      prefix: '<rootDir>/',
      useESM: true,
    },
  ),
  coverageProvider: 'v8',
};
