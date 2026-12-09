import { isDefined } from 'enjaz-force-shared/utils';

import { setFrontComponentEnvironmentVariables } from '@/remote/environment/utils/setFrontComponentEnvironmentVariables';
import { type FrontComponentRenderContext } from '@/types/FrontComponentRenderContext';

export const setFrontComponentEnvironmentVariablesFromRenderContext = (
  renderContext: Pick<
    FrontComponentRenderContext,
    | 'apiUrl'
    | 'functionsBaseUrl'
    | 'applicationAccessToken'
    | 'applicationVariables'
  >,
): void => {
  if (isDefined(renderContext.applicationVariables)) {
    setFrontComponentEnvironmentVariables({
      applicationVariables: JSON.stringify(renderContext.applicationVariables),
    });
  }

  if (isDefined(renderContext.apiUrl)) {
    setFrontComponentEnvironmentVariables({
      ENJAZ_FORCE_API_URL: renderContext.apiUrl,
    });
  }

  if (isDefined(renderContext.functionsBaseUrl)) {
    setFrontComponentEnvironmentVariables({
      ENJAZ_FORCE_FUNCTIONS_URL: renderContext.functionsBaseUrl,
    });
  }

  if (isDefined(renderContext.applicationAccessToken)) {
    setFrontComponentEnvironmentVariables({
      ENJAZ_FORCE_APP_ACCESS_TOKEN: renderContext.applicationAccessToken,
    });
  }
};
