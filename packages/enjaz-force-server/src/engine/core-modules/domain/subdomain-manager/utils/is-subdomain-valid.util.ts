import { RESERVED_SUBDOMAINS } from 'enjaz-force-shared/constants';
import { isValidEnjazForceSubdomain } from 'enjaz-force-shared/utils';

export const isSubdomainValid = (subdomain: string) => {
  return (
    isValidEnjazForceSubdomain(subdomain) &&
    !RESERVED_SUBDOMAINS.includes(subdomain.toLowerCase())
  );
};
