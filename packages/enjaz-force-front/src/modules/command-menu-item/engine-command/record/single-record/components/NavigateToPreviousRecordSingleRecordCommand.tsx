import { HeadlessEngineCommandWrapperEffect } from '@/command-menu-item/engine-command/components/HeadlessEngineCommandWrapperEffect';
import { useHeadlessCommandContextApi } from '@/command-menu-item/engine-command/hooks/useHeadlessCommandContextApi';
import { useNavigateToAdjacentRecord } from '@/object-record/record-show/hooks/useNavigateToAdjacentRecord';
import { useAdjacentRecordId } from '@/object-record/record-show/hooks/useAdjacentRecordId';
import { isDefined } from 'enjaz-force-shared/utils';
import { doNotTranslate } from 'enjaz-force-shared/i18n';

export const NavigateToPreviousRecordSingleRecordCommand = () => {
  const { objectMetadataItem, selectedRecords } =
    useHeadlessCommandContextApi();

  const recordId = selectedRecords[0]?.id;

  if (!isDefined(recordId) || !isDefined(objectMetadataItem)) {
    throw new Error(
      doNotTranslate(
        'Record ID and object metadata are required to navigate to previous record',
      ),
    );
  }

  const { adjacentRecordId, isLoading } = useAdjacentRecordId({
    objectNameSingular: objectMetadataItem.nameSingular,
    objectRecordId: recordId,
    direction: 'previous',
  });
  const navigateToAdjacentRecord = useNavigateToAdjacentRecord({
    objectNameSingular: objectMetadataItem.nameSingular,
  });

  return (
    <HeadlessEngineCommandWrapperEffect
      execute={() => navigateToAdjacentRecord(adjacentRecordId)}
      ready={!isLoading}
    />
  );
};
