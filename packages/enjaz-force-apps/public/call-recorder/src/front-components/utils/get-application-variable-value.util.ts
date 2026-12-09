import { getApplicationVariable } from 'enjaz-force-sdk/front-component';

export const getApplicationVariableValue = (variableKey: string): string =>
  getApplicationVariable(variableKey) ?? '';
