import { isArray, isString } from '@sniptt/guards';
import { isPlainObject } from 'enjaz-force-shared/utils';
import { type SelectOption } from 'enjaz-force-ui/primitives/input';

export const parseWorkflowCodeFieldsDynamicEnumOptions = (
  logicFunctionResult: unknown,
): SelectOption[] => {
  if (!isArray(logicFunctionResult)) {
    return [];
  }

  return logicFunctionResult.flatMap((option): SelectOption[] => {
    if (isString(option)) {
      return [{ value: option, label: option }];
    }

    if (
      isPlainObject(option) &&
      isString(option.value) &&
      isString(option.label)
    ) {
      return [{ value: option.value, label: option.label }];
    }

    return [];
  });
};
