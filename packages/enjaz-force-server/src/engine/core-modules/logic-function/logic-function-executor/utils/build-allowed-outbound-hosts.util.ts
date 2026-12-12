import { isNonEmptyString } from '@sniptt/guards';
import { isDefined } from 'enjaz-force-shared/utils';

// URL keeps the brackets of an IPv6 hostname; the guard compares hosts without them.
const stripIpv6Brackets = (hostname: string): string =>
  hostname.replace(/^\[|\]$/g, '');

const getHostnameOrNull = (url: string): string | null => {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
};

export const buildAllowedOutboundHosts = ({
  declaredAllowedOutboundHosts,
  enjazForceUrls,
  enjazForceHostnames = [],
}: {
  declaredAllowedOutboundHosts: string[] | null;
  enjazForceUrls: (string | null | undefined)[];
  enjazForceHostnames?: (string | null)[];
}): string[] | null => {
  if (!isDefined(declaredAllowedOutboundHosts)) {
    return null;
  }

  const allEnjazForceHostnames = [
    ...enjazForceUrls.filter(isNonEmptyString).map(getHostnameOrNull),
    ...enjazForceHostnames,
  ]
    .filter(isNonEmptyString)
    .map(stripIpv6Brackets);

  return [...new Set([...declaredAllowedOutboundHosts, ...allEnjazForceHostnames])];
};
