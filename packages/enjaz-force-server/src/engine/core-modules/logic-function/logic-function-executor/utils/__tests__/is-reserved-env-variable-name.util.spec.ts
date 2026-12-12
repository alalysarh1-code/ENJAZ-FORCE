import { isReservedEnvVariableName } from 'src/engine/core-modules/logic-function/logic-function-executor/utils/is-reserved-env-variable-name.util';

describe('isReservedEnvVariableName', () => {
  it.each([
    'ENJAZ_FORCE_API_URL',
    'APPLICATION_ID',
    'ENJAZ_FORCE_FUTURE_VARIABLE',
    'ENJAZ_FORCE_',
  ])('should reserve %s', (name) => {
    expect(isReservedEnvVariableName(name)).toBe(true);
  });

  it.each(['APP_API_KEY', 'enjaz_force_api_url', 'MY_ENJAZ_FORCE_VARIABLE', 'ENJAZ_FORCE'])(
    'should not reserve %s',
    (name) => {
      expect(isReservedEnvVariableName(name)).toBe(false);
    },
  );
});
