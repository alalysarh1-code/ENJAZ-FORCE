import { matchRoutes } from 'react-router-dom';
import { AppPath } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

import { type SplitViewPanePage } from '@/app/routing/split-view/types/SplitViewPanePage';

const SPLIT_VIEW_PANE_RECORD_ROUTES = [
  { path: AppPath.RecordIndexPage },
  { path: AppPath.RecordShowPage },
];

export const parseSplitViewPageFromPanePathname = (
  pathname: string,
): SplitViewPanePage | null => {
  const [match] =
    matchRoutes(SPLIT_VIEW_PANE_RECORD_ROUTES, { pathname }) ?? [];
  const { objectNamePlural, objectNameSingular, objectRecordId } =
    match?.params ?? {};

  if (isDefined(objectNamePlural)) {
    return {
      type: 'list',
      pathname,
      objectNamePlural,
    };
  }

  if (isDefined(objectNameSingular) && isDefined(objectRecordId)) {
    return {
      type: 'record',
      pathname,
      objectNameSingular,
      objectRecordId,
    };
  }

  return null;
};
