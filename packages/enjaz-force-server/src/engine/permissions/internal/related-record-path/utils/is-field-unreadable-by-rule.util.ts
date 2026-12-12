/* @license Enterprise */

import { type RowLevelRecordsPermissions } from 'enjaz-force-shared/types';

export const isFieldUnreadableByRule = ({
  rowLevelRecordsPermissions,
  fieldMetadataId,
}: {
  rowLevelRecordsPermissions: Pick<
    RowLevelRecordsPermissions,
    'unreadableFields'
  >;
  fieldMetadataId: string;
}): boolean =>
  (rowLevelRecordsPermissions.unreadableFields ?? []).includes(fieldMetadataId);
