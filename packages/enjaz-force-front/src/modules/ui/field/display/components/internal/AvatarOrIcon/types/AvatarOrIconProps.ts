import { type IconComponent } from 'enjaz-force-ui/icon';
import {
  type AvatarProps,
  type AvatarShape,
} from 'enjaz-force-ui/primitives/data-display';
import { type Nullable } from 'enjaz-force-shared/types';

export type AvatarOrIconProps = Pick<
  AvatarProps,
  'src' | 'name' | 'colorSeed'
> & {
  shape?: Nullable<AvatarShape>;
  Icon?: IconComponent;
  IconColor?: string;
  IconBackgroundColor?: string;
  isIconInverted?: boolean;
  onClick?: () => void;
};
