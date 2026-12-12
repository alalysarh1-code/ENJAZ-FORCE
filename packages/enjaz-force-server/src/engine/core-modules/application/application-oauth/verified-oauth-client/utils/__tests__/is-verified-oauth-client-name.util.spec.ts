import { isVerifiedOAuthClientName } from 'src/engine/core-modules/application/application-oauth/verified-oauth-client/utils/is-verified-oauth-client-name.util';

describe('isVerifiedOAuthClientName', () => {
  it.each([
    'ENJAZ FORCE CLI',
    '  enjaz force cli ',
    'ENJAZ FORCE CLI',
    'ENJAZ FORCE  CLI',
    'ENJAZ FORCE\u00a0CLI',
    'ENJAZ\u200b FORCE CLI',
    '\uff25\uff2e\uff2a\uff21\uff3a FORCE CLI',
    'Claude',
    'claude code',
    'ChatGPT',
  ])('should match "%s"', (name) => {
    expect(isVerifiedOAuthClientName(name)).toBe(true);
  });

  it.each(['ENJAZ FORCE CLI 2', 'My assistant', ''])(
    'should not match "%s"',
    (name) => {
      expect(isVerifiedOAuthClientName(name)).toBe(false);
    },
  );
});
