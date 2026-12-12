import { SUBDOMAIN_PATTERN } from '@/constants/SubdomainPattern';

export const isValidEnjazForceSubdomain = (subdomain: string): boolean => {
  return SUBDOMAIN_PATTERN.test(subdomain);
};
