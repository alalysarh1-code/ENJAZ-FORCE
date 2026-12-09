import { defineSettingsFrontComponent } from 'enjaz-force-sdk/define';
import { DesktopSettings } from 'src/components/DesktopSettings';

export default defineSettingsFrontComponent({
  universalIdentifier: 'c7f85fb5-a198-4e80-9ee1-53d80cc68761',
  name: 'desktop-settings',
  description: 'Download ENJAZ FORCE for macOS and configure desktop recording.',
  component: DesktopSettings,
});
