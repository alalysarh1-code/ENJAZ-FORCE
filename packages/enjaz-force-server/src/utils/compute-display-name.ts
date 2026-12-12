import { isDefined } from 'enjaz-force-shared/utils';
import { type FullNameMetadata } from 'enjaz-force-shared/types';

export const computeDisplayName = (
  name: FullNameMetadata | null | undefined,
) => {
  if (!name) {
    return '';
  }

  return Object.values(name).filter(isDefined).join(' ');
};
