import { buildAllowedOutboundHosts } from 'src/engine/core-modules/logic-function/logic-function-executor/utils/build-allowed-outbound-hosts.util';

describe('buildAllowedOutboundHosts', () => {
  it('leaves outbound traffic unrestricted for an app that declares no hosts', () => {
    expect(
      buildAllowedOutboundHosts({
        declaredAllowedOutboundHosts: null,
        enjazForceUrls: ['https://api.enjaz-force.com'],
      }),
    ).toBeNull();
  });

  it("adds ENJAZ FORCE's own hosts to the declared ones", () => {
    expect(
      buildAllowedOutboundHosts({
        declaredAllowedOutboundHosts: ['us-west-2.recall.ai'],
        enjazForceUrls: [
          'https://api.enjaz-force.com',
          'http://enjaz-force-server:3000',
          'https://api.enjaz-force.com/s/functions',
          undefined,
          '',
        ],
      }),
    ).toEqual(['us-west-2.recall.ai', 'api.enjaz-force.com', 'enjaz-force-server']);
  });

  it('adds an IPv6 ENJAZ FORCE host without its brackets, as the guard compares it', () => {
    expect(
      buildAllowedOutboundHosts({
        declaredAllowedOutboundHosts: [],
        enjazForceUrls: ['http://[::1]:3000'],
      }),
    ).toEqual(['::1']);
  });

  it('adds ENJAZ FORCE hostnames given as is, such as the presigned storage host', () => {
    expect(
      buildAllowedOutboundHosts({
        declaredAllowedOutboundHosts: ['us-west-2.recall.ai'],
        enjazForceUrls: ['https://api.enjaz-force.com'],
        enjazForceHostnames: ['s3.eu-west-3.amazonaws.com', '[::1]', null],
      }),
    ).toEqual([
      'us-west-2.recall.ai',
      'api.enjaz-force.com',
      's3.eu-west-3.amazonaws.com',
      '::1',
    ]);
  });

  it('allows only ENJAZ FORCE when the app declares an empty list', () => {
    expect(
      buildAllowedOutboundHosts({
        declaredAllowedOutboundHosts: [],
        enjazForceUrls: ['https://api.enjaz-force.com'],
      }),
    ).toEqual(['api.enjaz-force.com']);
  });
});
