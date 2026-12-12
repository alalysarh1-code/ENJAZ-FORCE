import { type IconComponent } from 'enjaz-force-ui/icon';

export type PermissionSummaryItem = {
  Icon: IconComponent;
  label: string;
  emphasis?: string;
  details?: {
    title: string;
    items: string[];
  };
};
