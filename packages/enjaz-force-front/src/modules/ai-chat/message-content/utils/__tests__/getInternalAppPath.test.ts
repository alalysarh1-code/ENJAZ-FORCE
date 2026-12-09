import { getInternalAppPath } from '@/ai-chat/message-content/utils/getInternalAppPath';

const APP_ORIGIN = 'https://acme.enjaz-force.com';

describe('getInternalAppPath', () => {
  it.each([
    [
      'https://acme.enjaz-force.com/objects/companies?viewId=1',
      '/objects/companies?viewId=1',
    ],
    [
      'https://acme.enjaz-force.com/settings/applications#installed',
      '/settings/applications#installed',
    ],
    ['/object/company/1', '/object/company/1'],
  ])('should return the app path of %s', (href, expected) => {
    expect(getInternalAppPath({ href, appOrigin: APP_ORIGIN })).toBe(expected);
  });

  it.each([
    'https://example.com/objects/companies',
    'https://other.enjaz-force.com/objects/companies',
    '//example.com/path',
    'mailto:sarah@acme.com',
    '#section',
    'blob:https://acme.enjaz-force.com/1b9d6bcd',
    undefined,
  ])('should not treat %s as an app path', (href) => {
    expect(getInternalAppPath({ href, appOrigin: APP_ORIGIN })).toBeUndefined();
  });
});
