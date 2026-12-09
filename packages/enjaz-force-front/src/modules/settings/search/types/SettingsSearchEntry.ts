import { type IconComponent } from 'enjaz-force-ui/icon';

export type SettingsSearchEntry = {
  id: string;
  label: string;
  keywords: string[];
  breadcrumb: string[];
  Icon: IconComponent;
  link: string;
};
