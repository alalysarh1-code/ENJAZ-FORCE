import { isValidDomain } from '@/utils/url/isValidDomain';

describe('isValidDomain', () => {
  it.each([
    'enjaz-force.com',
    'https://www.enjaz-force.com/careers?x=1',
    'blog.enjaz-force.com',
    'enjaz-force.co.uk',
    'münchen.de',
    'enjaz-force.com.',
    'enjaz-force.com:8080',
  ])('should accept %s', (rawDomain) => {
    expect(isValidDomain(rawDomain)).toBe(true);
  });

  it.each([
    'not a domain',
    'enjaz-force',
    'javascript:alert(1)',
    '<script>',
    'localhost',
    '192.168.1.1',
    '',
  ])('should reject %s', (rawDomain) => {
    expect(isValidDomain(rawDomain)).toBe(false);
  });

  it('should judge a backslash host the way a browser reads it', () => {
    expect(isValidDomain('enjaz-force.com\\@evil.com')).toBe(true);
    expect(isValidDomain('enjaz-force.com\\@not a domain')).toBe(true);
  });
});
