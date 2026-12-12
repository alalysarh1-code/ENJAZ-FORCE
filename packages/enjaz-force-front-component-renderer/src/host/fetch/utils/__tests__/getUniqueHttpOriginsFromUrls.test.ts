import { getUniqueHttpOriginsFromUrls } from '../getUniqueHttpOriginsFromUrls';

describe('getUniqueHttpOriginsFromUrls', () => {
  it('should reduce urls to their origins', () => {
    expect(
      getUniqueHttpOriginsFromUrls([
        'https://api.enjazforce.test/graphql',
        'http://functions.enjazforce.test/base/path',
      ]),
    ).toEqual(['https://api.enjazforce.test', 'http://functions.enjazforce.test']);
  });

  it('should deduplicate identical origins', () => {
    expect(
      getUniqueHttpOriginsFromUrls([
        'https://api.enjazforce.test/graphql',
        'https://api.enjazforce.test/rest/front-components/id',
      ]),
    ).toEqual(['https://api.enjazforce.test']);
  });

  it('should drop undefined urls', () => {
    expect(
      getUniqueHttpOriginsFromUrls([undefined, 'https://api.enjazforce.test']),
    ).toEqual(['https://api.enjazforce.test']);
  });

  it('should drop malformed urls', () => {
    expect(
      getUniqueHttpOriginsFromUrls(['not a url', 'https://api.enjazforce.test']),
    ).toEqual(['https://api.enjazforce.test']);
  });

  it('should drop urls with non http schemes', () => {
    expect(
      getUniqueHttpOriginsFromUrls([
        'data:text/html,<script>alert(1)</script>',
        'file:///etc/passwd',
        'blob:https://api.enjazforce.test/id',
        'https://api.enjazforce.test',
      ]),
    ).toEqual(['https://api.enjazforce.test']);
  });
});
