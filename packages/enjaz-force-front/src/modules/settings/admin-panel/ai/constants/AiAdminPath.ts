import { SettingsPath } from 'enjaz-force-shared/types';
import { getSettingsPath } from 'enjaz-force-shared/utils';

export const AI_ADMIN_PATH = getSettingsPath(
  SettingsPath.AdminPanel,
  undefined,
  undefined,
  'ai',
);
