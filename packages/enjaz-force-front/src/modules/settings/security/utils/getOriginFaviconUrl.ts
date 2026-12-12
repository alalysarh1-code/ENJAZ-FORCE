import {
  getLogoUrlFromDomainName,
  isValidDomain,
  normalizeDomain,
} from 'enjaz-force-shared/utils';

import { PRIVATE_DOMAIN_SUFFIXES } from '@/settings/security/constants/PrivateDomainSuffixes';

export const getOriginFaviconUrl = ({
  origin,
  allowRequestsToEnjazForceIcons,
}: {
  origin: string;
  allowRequestsToEnjazForceIcons: boolean;
}) => {
  const domain = normalizeDomain(origin);

  const isPrivateDomain = PRIVATE_DOMAIN_SUFFIXES.some((suffix) =>
    domain.endsWith(`.${suffix}`),
  );

  if (
    !allowRequestsToEnjazForceIcons ||
    isPrivateDomain ||
    !isValidDomain(domain)
  ) {
    return undefined;
  }

  return getLogoUrlFromDomainName(domain);
};
