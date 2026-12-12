import { type ApplicationBilling } from 'enjaz-force-shared/application';
import { isDefined } from 'enjaz-force-shared/utils';

export const doesApplicationBillCredits = (
  billing: ApplicationBilling | undefined,
): boolean => Object.values(billing?.operations ?? {}).some(isDefined);
