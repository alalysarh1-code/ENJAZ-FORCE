import { matchPath, useLocation } from 'react-router-dom';
import { AppPath } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

export const useIsCoreAgentsIndexPage = () => {
  const location = useLocation();

  return isDefined(matchPath(AppPath.AgentIndexPage, location.pathname));
};
