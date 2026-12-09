import { type IconComponent } from 'enjaz-force-ui/icon';
import {
  type ButtonColor,
  type ButtonVariant,
} from 'enjaz-force-ui/primitives/input';

export type SettingsBillingPlanAction = {
  color?: ButtonColor;
  disabled?: boolean;
  Icon?: IconComponent;
  isLoading?: boolean;
  onClick?: () => void;
  title: string;
  variant: ButtonVariant;
};
