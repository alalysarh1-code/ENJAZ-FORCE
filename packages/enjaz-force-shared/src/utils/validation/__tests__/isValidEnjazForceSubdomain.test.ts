import { isValidEnjazForceSubdomain } from '@/utils/validation/isValidEnjazForceSubdomain';

describe('isValidEnjazForceSubdomain', () => {
  describe('valid subdomains', () => {
    it('should accept standard alphanumeric subdomains', () => {
      expect(isValidEnjazForceSubdomain('abc')).toBe(true);
      expect(isValidEnjazForceSubdomain('test123')).toBe(true);
      expect(isValidEnjazForceSubdomain('company1')).toBe(true);
      expect(isValidEnjazForceSubdomain('workspace2024')).toBe(true);
    });

    it('should accept subdomains with hyphens in the middle', () => {
      expect(isValidEnjazForceSubdomain('my-company')).toBe(true);
      expect(isValidEnjazForceSubdomain('test-workspace')).toBe(true);
      expect(isValidEnjazForceSubdomain('multi-word-subdomain')).toBe(true);
      expect(isValidEnjazForceSubdomain('a-b-c-d-e')).toBe(true);
    });

    it('should accept minimum length subdomains (1 character)', () => {
      expect(isValidEnjazForceSubdomain('a')).toBe(true);
      expect(isValidEnjazForceSubdomain('1')).toBe(true);
      expect(isValidEnjazForceSubdomain('ab')).toBe(true);
      expect(isValidEnjazForceSubdomain('a-b')).toBe(true);
    });

    it('should accept maximum length subdomains (30 characters)', () => {
      const exactly30 = 'a' + 'b'.repeat(28) + 'c';

      expect(exactly30.length).toBe(30);
      expect(isValidEnjazForceSubdomain(exactly30)).toBe(true);
    });

    it('should accept numeric-only subdomains', () => {
      expect(isValidEnjazForceSubdomain('123')).toBe(true);
      expect(isValidEnjazForceSubdomain('456789')).toBe(true);
      expect(isValidEnjazForceSubdomain('1-2-3')).toBe(true);
    });
  });

  describe('invalid subdomains', () => {
    it('should reject empty strings', () => {
      expect(isValidEnjazForceSubdomain('')).toBe(false);
    });

    it('should reject subdomains longer than 30 characters', () => {
      const tooLong = 'a'.repeat(31);

      expect(isValidEnjazForceSubdomain(tooLong)).toBe(false);
    });

    it('should reject subdomains starting with a hyphen', () => {
      expect(isValidEnjazForceSubdomain('-test')).toBe(false);
      expect(isValidEnjazForceSubdomain('-abc')).toBe(false);
    });

    it('should reject subdomains ending with a hyphen', () => {
      expect(isValidEnjazForceSubdomain('test-')).toBe(false);
      expect(isValidEnjazForceSubdomain('abc-')).toBe(false);
    });

    it('should reject subdomains with uppercase letters', () => {
      expect(isValidEnjazForceSubdomain('Test')).toBe(false);
      expect(isValidEnjazForceSubdomain('MyCompany')).toBe(false);
      expect(isValidEnjazForceSubdomain('WORKSPACE')).toBe(false);
    });

    it('should reject subdomains with special characters', () => {
      expect(isValidEnjazForceSubdomain('test@company')).toBe(false);
      expect(isValidEnjazForceSubdomain('my_workspace')).toBe(false);
      expect(isValidEnjazForceSubdomain('test.company')).toBe(false);
      expect(isValidEnjazForceSubdomain('workspace#1')).toBe(false);
    });

    it('should reject subdomains with spaces', () => {
      expect(isValidEnjazForceSubdomain('test company')).toBe(false);
      expect(isValidEnjazForceSubdomain(' test')).toBe(false);
      expect(isValidEnjazForceSubdomain('test ')).toBe(false);
    });

    it('should reject subdomains starting with "api-"', () => {
      expect(isValidEnjazForceSubdomain('api-test')).toBe(false);
      expect(isValidEnjazForceSubdomain('api-company')).toBe(false);
      expect(isValidEnjazForceSubdomain('api-123')).toBe(false);
    });

    it('should accept subdomains containing "api" not as prefix', () => {
      expect(isValidEnjazForceSubdomain('myapi')).toBe(true);
      expect(isValidEnjazForceSubdomain('rapid')).toBe(true);
    });

    it('should reject subdomains with only hyphens', () => {
      expect(isValidEnjazForceSubdomain('---')).toBe(false);
      expect(isValidEnjazForceSubdomain('----')).toBe(false);
    });

    it('should reject whitespace-only strings', () => {
      expect(isValidEnjazForceSubdomain('   ')).toBe(false);
      expect(isValidEnjazForceSubdomain('\t')).toBe(false);
      expect(isValidEnjazForceSubdomain('\n')).toBe(false);
    });

    it('should reject unicode characters', () => {
      expect(isValidEnjazForceSubdomain('café')).toBe(false);
      expect(isValidEnjazForceSubdomain('tëst')).toBe(false);
    });
  });
});
