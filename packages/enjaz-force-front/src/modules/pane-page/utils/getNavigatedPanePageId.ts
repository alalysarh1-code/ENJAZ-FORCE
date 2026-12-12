import { isDefined } from 'enjaz-force-shared/utils';

import { type PanePageIds } from '@/pane-page/types/PanePageIds';

export const getNavigatedPanePageId = ({
  currentPanePageIds,
  destinationPanePageIds: { first, second },
}: {
  currentPanePageIds: Pick<PanePageIds, 'second'> | undefined;
  destinationPanePageIds: PanePageIds;
}) => {
  if (!isDefined(second) || second === currentPanePageIds?.second) {
    return first;
  }

  return second;
};
