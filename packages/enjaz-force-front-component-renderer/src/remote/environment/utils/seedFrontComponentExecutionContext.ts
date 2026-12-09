import { isDefined } from 'enjaz-force-shared/utils';

import { type FrontComponentExecutionContext } from 'enjaz-force-sdk/front-component';

import { getFrontComponentExecutionContext } from '@/remote/environment/utils/getFrontComponentExecutionContext';
import { setFrontComponentExecutionContext } from '@/remote/environment/utils/setFrontComponentExecutionContext';

export const seedFrontComponentExecutionContext = (
  context: FrontComponentExecutionContext,
): void => {
  if (isDefined(getFrontComponentExecutionContext())) {
    return;
  }

  setFrontComponentExecutionContext(context);
};
