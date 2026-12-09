import { isHostnameOrSubdomainOf } from 'src/engine/core-modules/domain/domain-server-config/utils/is-hostname-or-subdomain-of.util';

describe('isHostnameOrSubdomainOf', () => {
  const domains = ['enjaz-force.com', 'api.example.com', 'withenjaz-force.com'];

  it.each([
    { hostname: 'enjaz-force.com', expected: true },
    { hostname: 'acme.enjaz-force.com', expected: true },
    { hostname: 'api.example.com', expected: true },
    { hostname: 'API.Example.com.', expected: true },
    { hostname: 'withenjaz-force.com', expected: true },
    { hostname: 'acme.withenjaz-force.com', expected: true },
    { hostname: 'example.com', expected: false },
    { hostname: 'donate.charity.org', expected: false },
    { hostname: 'notenjaz-force.com', expected: false },
  ])('returns $expected for $hostname', ({ hostname, expected }) => {
    expect(isHostnameOrSubdomainOf({ hostname, domains })).toBe(expected);
  });

  it('ignores unset domains', () => {
    expect(
      isHostnameOrSubdomainOf({
        hostname: 'donate.charity.org',
        domains: [undefined, ''],
      }),
    ).toBe(false);
  });
});
