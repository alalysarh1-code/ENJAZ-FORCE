import { type ViewFieldRelationScopeSort } from 'enjaz-force-shared/types';

export type RelationScopeFieldReference = Pick<
  ViewFieldRelationScopeSort,
  'fieldMetadataId' | 'relationTargetFieldMetadataId'
>;
