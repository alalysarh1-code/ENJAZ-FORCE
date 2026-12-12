import { getLinkNavigationMenuItemComputedLink } from '@/navigation-menu-item/common/utils/getLinkNavigationMenuItemComputedLink';

describe('getLinkNavigationMenuItemComputedLink', () => {
  it('keeps absolute URLs', () => {
    expect(
      getLinkNavigationMenuItemComputedLink({ link: 'https://enjaz-force.com' }),
    ).toBe('https://enjaz-force.com');
  });

  it('prefixes bare domains with https', () => {
    expect(getLinkNavigationMenuItemComputedLink({ link: 'enjaz-force.com' })).toBe(
      'https://enjaz-force.com',
    );
  });

  it('keeps internal app paths', () => {
    expect(getLinkNavigationMenuItemComputedLink({ link: '/workflows' })).toBe(
      '/workflows',
    );
  });

  it('keeps protocol-relative URLs external', () => {
    expect(getLinkNavigationMenuItemComputedLink({ link: '//evil.com' })).toBe(
      'https:////evil.com',
    );
  });

  it('keeps a path with control characters external', () => {
    expect(
      getLinkNavigationMenuItemComputedLink({ link: '/\t/evil.com' }),
    ).toBe('https:///\t/evil.com');
  });

  it('keeps an uppercase scheme as is', () => {
    expect(
      getLinkNavigationMenuItemComputedLink({ link: 'HTTPS://enjaz-force.com' }),
    ).toBe('HTTPS://enjaz-force.com');
  });

  it('keeps localhost URLs external', () => {
    expect(
      getLinkNavigationMenuItemComputedLink({
        link: 'localhost:3000/workflows',
      }),
    ).toBe('https://localhost:3000/workflows');
  });

  it('returns an empty string without a link', () => {
    expect(getLinkNavigationMenuItemComputedLink({ link: null })).toBe('');
  });
});
