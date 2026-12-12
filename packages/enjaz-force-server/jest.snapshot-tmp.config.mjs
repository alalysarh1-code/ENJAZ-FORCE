import base from './jest.config.mjs';

export default {
  ...base,
  moduleNameMapper: {
    '^enjaz-force-shared/(.*)$': '<rootDir>/../enjaz-force-shared/src/$1',
    '^@/(.*)$': '<rootDir>/../enjaz-force-shared/src/$1',
    ...base.moduleNameMapper,
  },
};
