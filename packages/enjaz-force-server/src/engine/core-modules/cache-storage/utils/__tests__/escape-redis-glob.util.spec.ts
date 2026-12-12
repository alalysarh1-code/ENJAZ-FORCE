import { escapeRedisGlob } from 'src/engine/core-modules/cache-storage/utils/escape-redis-glob.util';

describe('escapeRedisGlob', () => {
  it.each([
    ['', ''],
    ['{enjaz-force-cache}:engine:workspace:', '{enjaz-force-cache}:engine:workspace:'],
    ['{enjazForce[prod]}', '{enjazForce\\[prod\\]}'],
    ['{enjaz-force*}', '{enjaz-force\\*}'],
    ['{enjaz-force?}', '{enjaz-force\\?}'],
    ['{enjaz-force\\prod}', '{enjaz-force\\\\prod}'],
    ['{enjaz-force]prod}', '{enjaz-force\\]prod}'],
  ])('escapes %s as literal Redis glob text', (value, expected) => {
    expect(escapeRedisGlob(value)).toBe(expected);
  });
});
