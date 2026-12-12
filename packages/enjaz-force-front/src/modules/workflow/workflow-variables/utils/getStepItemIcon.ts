import { type InputSchemaPropertyType } from 'enjaz-force-shared/workflow';
import { FieldMetadataType } from 'enjaz-force-shared/types';
import { doNotTranslate } from 'enjaz-force-shared/i18n';

export const getStepItemIcon = ({
  itemType,
}: {
  itemType?: InputSchemaPropertyType;
}) => {
  if (itemType === 'string' || itemType === FieldMetadataType.TEXT) {
    return 'IconAbc';
  }

  if (
    itemType === 'number' ||
    itemType === FieldMetadataType.NUMERIC ||
    itemType === FieldMetadataType.NUMBER
  ) {
    return doNotTranslate('Icon123');
  }

  if (itemType === 'boolean' || itemType === FieldMetadataType.BOOLEAN) {
    return 'IconCheckbox';
  }

  if (itemType === 'array' || itemType === FieldMetadataType.ARRAY) {
    return 'IconBrackets';
  }

  if (itemType === 'object') {
    return 'IconBraces';
  }

  if (itemType === 'unknown') {
    return 'IconQuestionMark';
  }

  return undefined;
};
