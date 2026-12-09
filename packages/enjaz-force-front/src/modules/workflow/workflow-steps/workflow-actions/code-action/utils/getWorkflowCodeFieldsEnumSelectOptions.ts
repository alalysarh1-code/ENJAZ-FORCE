import { isNonEmptyArray } from '@sniptt/guards';
import { isDefined } from 'enjaz-force-shared/utils';
import { type InputSchemaProperty } from 'enjaz-force-shared/workflow';
import { type SelectOption } from 'enjaz-force-ui/primitives/input';

export const getWorkflowCodeFieldsEnumSelectOptions = (
  property: InputSchemaProperty | undefined,
): SelectOption[] => {
  if (!isDefined(property) || !isNonEmptyArray(property.enum)) {
    return [];
  }

  return property.enum.map((value) => ({
    value,
    label: value,
  }));
};
