import { type MessageDescriptor } from '@lingui/core';
import { type SettingsPath } from 'enjaz-force-shared/types';
import { type IconComponent } from 'enjaz-force-ui/icon';

import { type SettingsTabDefinition } from '@/settings/types/SettingsTabDefinition';

export type SettingsPageDefinition = {
  path: SettingsPath;
  label: MessageDescriptor;
  Icon: IconComponent;
  tabs?: Record<string, SettingsTabDefinition>;
};
