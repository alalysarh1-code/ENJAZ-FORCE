import { normalizeDomain } from '@/utils/url/normalizeDomain';

describe('normalizeDomain', () => {
  it.each([
    'enjaz-force.com',
    'ENJAZ-FORCE.com',
    'www.enjaz-force.com',
    'https://enjaz-force.com',
    'https://www.enjaz-force.com/',
    'http://www.enjaz-force.com/careers?utm=1#team',
    '  https://enjaz-force.com  ',
    'enjaz-force.com.',
    'enjaz-force.com:8080',
    'https://user:secret@www.enjaz-force.com',
    'ftp://enjaz-force.com',
  ])('should reduce %s to the bare domain', (rawDomain) => {
    expect(normalizeDomain(rawDomain)).toBe('enjaz-force.com');
  });

  it('should keep subdomains other than www', () => {
    expect(normalizeDomain('https://blog.enjaz-force.com')).toBe('blog.enjaz-force.com');
  });

  it('should fold an internationalized domain onto its punycode spelling', () => {
    expect(normalizeDomain('münchen.de')).toBe('xn--mnchen-3ya.de');
    expect(normalizeDomain('https://München.de')).toBe('xn--mnchen-3ya.de');
    expect(normalizeDomain('xn--mnchen-3ya.de')).toBe('xn--mnchen-3ya.de');
  });

  it('should read a backslash as a path separator, like a browser does', () => {
    expect(normalizeDomain('enjaz-force.com\\@evil.com')).toBe('enjaz-force.com');
    expect(normalizeDomain('https://enjaz-force.com\\evil.com/x')).toBe(
      'enjaz-force.com',
    );
  });

  it('should drop every user info segment', () => {
    expect(normalizeDomain('https://a@b@enjaz-force.com')).toBe('enjaz-force.com');
  });

  it('should strip every repeated www label and trailing dot in one pass', () => {
    expect(normalizeDomain('www.www.enjaz-force.com')).toBe('enjaz-force.com');
    expect(normalizeDomain('enjaz-force.com..')).toBe('enjaz-force.com');
  });

  it.each([
    'enjaz-force.com',
    'https://www.enjaz-force.com/careers?x=1',
    'www.www.enjaz-force.com',
    'enjaz-force.com..',
    'münchen.de',
    'not a domain',
    '',
  ])('should already be normalized after one pass for %s', (rawDomain) => {
    const normalized = normalizeDomain(rawDomain);

    expect(normalizeDomain(normalized)).toBe(normalized);
  });

  it('should return an empty string for an empty value', () => {
    expect(normalizeDomain('')).toBe('');
  });

  it('should hand back something unparseable rather than throwing', () => {
    expect(normalizeDomain('not a domain')).toBe('not a domain');
  });
});
