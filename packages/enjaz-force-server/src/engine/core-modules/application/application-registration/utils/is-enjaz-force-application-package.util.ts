import { isNonEmptyString } from '@sniptt/guards';

const ENJAZ_FORCE_APPLICATION_PACKAGE_SCOPE = '@enjaz-force/';

export const isEnjazForceApplicationPackage = (
  sourcePackage: string | null | undefined,
): boolean =>
  isNonEmptyString(sourcePackage) &&
  sourcePackage.startsWith(ENJAZ_FORCE_APPLICATION_PACKAGE_SCOPE);
