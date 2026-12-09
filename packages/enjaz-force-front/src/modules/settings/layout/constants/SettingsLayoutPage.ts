import { msg } from '@lingui/core/macro';
import { SettingsPath } from 'enjaz-force-shared/types';
import { IconAppWindow } from 'enjaz-force-ui/icon';

import { type SettingsPageDefinition } from '@/settings/types/SettingsPageDefinition';

export const SETTINGS_LAYOUT_PAGE = {
  path: SettingsPath.Layout,
  label: msg`Layout`,
  Icon: IconAppWindow,
} as const satisfies SettingsPageDefinition;
