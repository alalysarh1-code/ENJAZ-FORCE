import { capitalize } from 'enjaz-force-shared/utils';

export const humanizeToolName = (toolName: string) =>
  capitalize(toolName.replace(/[_.-]+/g, ' ').trim());
