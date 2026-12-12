import { type FieldMetadataType } from 'enjaz-force-shared/types';

export type WorkspaceSchemaField = {
  name: string;
  type: FieldMetadataType;
  relationTargetObjectName?: string;
  isToMany?: boolean;
  optionValues?: string[];
};
