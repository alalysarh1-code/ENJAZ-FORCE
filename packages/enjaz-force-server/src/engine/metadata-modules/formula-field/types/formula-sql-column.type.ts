import { type FieldMetadataType } from 'enjaz-force-shared/types';

export type FormulaSqlColumn = {
  columnName: string;
  columnFieldMetadataType: FieldMetadataType;
  fieldUniversalIdentifier: string;
};
