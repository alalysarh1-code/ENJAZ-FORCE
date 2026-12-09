import { type FrontComponentExecutionContext } from 'enjaz-force-sdk/front-component';

import { FRONT_COMPONENT_CONTEXT_KEY } from 'enjaz-force-sdk/front-component-renderer';
import { isDefined } from 'enjaz-force-shared/utils';

import { toGlobalScopeRecord } from '@/polyfills/utils/toGlobalScopeRecord';
import { getFrontComponentExecutionContext } from '@/remote/environment/utils/getFrontComponentExecutionContext';
import { getFrontComponentExecutionContextListeners } from '@/remote/environment/utils/getFrontComponentExecutionContextListeners';
import { reuseUnchangedExecutionContextValues } from '@/remote/environment/utils/reuseUnchangedExecutionContextValues';

export const setFrontComponentExecutionContext = (
  context: FrontComponentExecutionContext,
): void => {
  const previousContext = getFrontComponentExecutionContext();

  toGlobalScopeRecord(globalThis)[FRONT_COMPONENT_CONTEXT_KEY] = isDefined(
    previousContext,
  )
    ? reuseUnchangedExecutionContextValues({
        previousExecutionContext: previousContext,
        nextExecutionContext: context,
      })
    : context;

  for (const listener of getFrontComponentExecutionContextListeners()) {
    listener();
  }
};
