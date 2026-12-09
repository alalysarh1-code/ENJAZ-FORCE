import { type AvatarShape } from 'enjaz-force-ui/primitives/data-display';
import { type IconComponent } from 'enjaz-force-ui/icon';

export type SelectableItem<T = object> = T & {
  id: string;
  name: string;
  avatarUrl?: string;
  avatarShape?: AvatarShape;
  AvatarIcon?: IconComponent;
  isSelected: boolean;
  isIconInverted?: boolean;
};
