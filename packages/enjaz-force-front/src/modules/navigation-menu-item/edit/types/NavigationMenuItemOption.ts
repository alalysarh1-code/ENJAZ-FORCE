import { type ReactNode } from 'react';
import { type IconComponent } from 'enjaz-force-ui/icon';
import { type ListItemDescriptionPlacement } from 'enjaz-force-ui/primitives/navigation';

export type NavigationMenuItemOption = {
  id: string;
  label: string;
  searchableValues?: string[];
  contextualText?: string;
  contextualTextPlacement?: ListItemDescriptionPlacement;
  Icon?: IconComponent;
  icon?: ReactNode;
  onClick: () => void;
  isDisabled?: boolean;
  isAlreadyInSidebar?: boolean;
  hasSubMenu?: boolean;
  accent?: 'default' | 'danger';
};
