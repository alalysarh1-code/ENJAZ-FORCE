import { STANDARD_OBJECTS } from 'enjaz-force-shared/metadata';
import { isDefined } from 'enjaz-force-shared/utils';

export const hasTimelineActivityObjectMetadata = ({
  byUniversalIdentifier,
}: {
  byUniversalIdentifier: Partial<Record<string, unknown>>;
}): boolean =>
  isDefined(
    byUniversalIdentifier[
      STANDARD_OBJECTS.timelineActivity.universalIdentifier
    ],
  );
