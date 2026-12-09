import { isOAuthResourceServedByOrigins } from 'src/engine/core-modules/application/application-oauth/utils/is-oauth-resource-served-by-origins.util';

const ORIGINS = ['https://api.enjaz-force.com', 'https://acme.enjaz-force.com/'];

describe('isOAuthResourceServedByOrigins', () => {
  it.each([
    'https://api.enjaz-force.com',
    'https://api.enjaz-force.com/',
    'https://api.enjaz-force.com/mcp',
    'https://acme.enjaz-force.com/mcp/',
  ])('should accept %s', (resource) => {
    expect(isOAuthResourceServedByOrigins({ resource, origins: ORIGINS })).toBe(
      true,
    );
  });

  it.each([
    'https://evil.example.com/mcp',
    'https://api.enjaz-force.com.evil.example.com/mcp',
    'http://api.enjaz-force.com/mcp',
    'https://api.enjaz-force.com:8443/mcp',
    'https://api.enjaz-force.com/mcp/other',
    'https://api.enjaz-force.com/rest',
    'https://api.enjaz-force.com/mcp?server=evil',
    'https://api.enjaz-force.com/mcp#fragment',
    'https://user@api.enjaz-force.com/mcp',
    'api.enjaz-force.com/mcp',
    '',
  ])('should refuse %s', (resource) => {
    expect(isOAuthResourceServedByOrigins({ resource, origins: ORIGINS })).toBe(
      false,
    );
  });
});
