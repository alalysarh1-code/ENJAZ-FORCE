import { type UniversalViewFieldRelationScope } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

export const isViewFieldRelationScopeReferencingField = ({
  universalRelationScope,
  fieldMetadataUniversalIdentifier,
}: {
  universalRelationScope: UniversalViewFieldRelationScope | null;
  fieldMetadataUniversalIdentifier: string;
}): boolean =>
  isDefined(universalRelationScope) &&
  [...universalRelationScope.filters, ...universalRelationScope.sorts].some(
    (fieldReference) =>
      fieldReference.fieldMetadataUniversalIdentifier ===
        fieldMetadataUniversalIdentifier ||
      fieldReference.relationTargetFieldMetadataUniversalIdentifier ===
        fieldMetadataUniversalIdentifier,
  );
