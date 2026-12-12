import { buildHostFetchPolicyFromFrontComponentUrls } from '../buildHostFetchPolicyFromFrontComponentUrls';

describe('buildHostFetchPolicyFromFrontComponentUrls', () => {
  it('should derive allowed origins from the api, functions and component urls', () => {
    const hostFetchPolicy = buildHostFetchPolicyFromFrontComponentUrls({
      componentUrl:
        'https://components.enjazforce.test/rest/front-components/component-id',
      apiUrl: 'https://api.enjazforce.test/graphql',
      functionsBaseUrl: 'https://functions.enjazforce.test/base',
    });

    expect(hostFetchPolicy.allowedOrigins).toEqual([
      'https://api.enjazforce.test',
      'https://functions.enjazforce.test',
      'https://components.enjazforce.test',
    ]);
  });

  it('should drop undefined urls', () => {
    const hostFetchPolicy = buildHostFetchPolicyFromFrontComponentUrls({
      componentUrl: 'https://api.enjazforce.test/rest/front-components/id',
    });

    expect(hostFetchPolicy.allowedOrigins).toEqual(['https://api.enjazforce.test']);
  });

  it('should drop malformed urls', () => {
    const hostFetchPolicy = buildHostFetchPolicyFromFrontComponentUrls({
      componentUrl: 'https://api.enjazforce.test/rest/front-components/id',
      apiUrl: 'not a url',
    });

    expect(hostFetchPolicy.allowedOrigins).toEqual(['https://api.enjazforce.test']);
  });

  it('should drop urls with non http schemes', () => {
    const hostFetchPolicy = buildHostFetchPolicyFromFrontComponentUrls({
      componentUrl: 'https://api.enjazforce.test/rest/front-components/id',
      apiUrl: 'data:text/html,<script>alert(1)</script>',
      functionsBaseUrl: 'file:///etc/passwd',
    });

    expect(hostFetchPolicy.allowedOrigins).toEqual(['https://api.enjazforce.test']);
  });

  it('should deduplicate identical origins', () => {
    const hostFetchPolicy = buildHostFetchPolicyFromFrontComponentUrls({
      componentUrl: 'https://api.enjazforce.test/rest/front-components/id',
      apiUrl: 'https://api.enjazforce.test/graphql',
      functionsBaseUrl: 'https://api.enjazforce.test/functions',
    });

    expect(hostFetchPolicy.allowedOrigins).toEqual(['https://api.enjazforce.test']);
  });

  it('should mark the component and sdk client urls as file storage redirectable', () => {
    const hostFetchPolicy = buildHostFetchPolicyFromFrontComponentUrls({
      componentUrl: 'https://api.enjazforce.test/rest/front-components/id',
      sdkClientUrls: {
        core: 'https://api.enjazforce.test/sdk-client/application-id/core',
        metadata: 'https://api.enjazforce.test/sdk-client/application-id/metadata',
      },
    });

    expect(hostFetchPolicy.fileStorageRedirectableUrls).toEqual([
      'https://api.enjazforce.test/rest/front-components/id',
      'https://api.enjazforce.test/sdk-client/application-id/core',
      'https://api.enjazforce.test/sdk-client/application-id/metadata',
    ]);
  });

  it('should mark only the component url as redirectable when sdk client urls are undefined', () => {
    const hostFetchPolicy = buildHostFetchPolicyFromFrontComponentUrls({
      componentUrl: 'https://api.enjazforce.test/rest/front-components/id',
    });

    expect(hostFetchPolicy.fileStorageRedirectableUrls).toEqual([
      'https://api.enjazforce.test/rest/front-components/id',
    ]);
  });
});
