import { type FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { computeRelationGqlFieldJoinColumnName } from 'enjaz-force-shared/utils';

export const findFieldMetadataItemByDiffKey = (
  fieldMetadataItems: FieldMetadataItem[],
  diffKey: string,
): FieldMetadataItem | undefined => {
  const fieldMetadataItemByName = fieldMetadataItems.find(
    (fieldMetadataItem) => fieldMetadataItem.name === diffKey,
  );

  if (fieldMetadataItemByName) {
    return fieldMetadataItemByName;
  }

  return fieldMetadataItems.find(
    (fieldMetadataItem) =>
      computeRelationGqlFieldJoinColumnName({
        name: fieldMetadataItem.name,
      }) === diffKey,
  );
};
