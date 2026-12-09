import { isOAuthIssuerServedByOrigins } from 'src/engine/core-modules/application/application-oauth/utils/is-oauth-issuer-served-by-origins.util';

const ORIGINS = [
  'https://api.enjaz-force.com/',
  'https://acme.enjaz-force.com/',
  'https://crm.acme.com/',
];

describe('isOAuthIssuerServedByOrigins', () => {
  it.each([
    'https://api.enjaz-force.com',
    'https://acme.enjaz-force.com',
    'https://crm.acme.com',
  ])('should accept %s', (issuer) => {
    expect(isOAuthIssuerServedByOrigins({ issuer, origins: ORIGINS })).toBe(
      true,
    );
  });

  it.each([
    'https://attacker.example.com',
    'https://api.enjaz-force.com.attacker.example.com',
    'http://api.enjaz-force.com',
    'https://api.enjaz-force.com:8443',
    'https://other.enjaz-force.com',
    'https://crm.acme.com/',
    'https://crm.acme.com:443',
    'https://CRM.acme.com',
    'https://api.enjaz-force.com/mcp',
    'https://api.enjaz-force.com/?x=1',
    'https://api.enjaz-force.com/#fragment',
    'https://user@api.enjaz-force.com',
    'https://:secret@api.enjaz-force.com',
    'api.enjaz-force.com',
    '',
  ])('should refuse %s', (issuer) => {
    expect(isOAuthIssuerServedByOrigins({ issuer, origins: ORIGINS })).toBe(
      false,
    );
  });
});
