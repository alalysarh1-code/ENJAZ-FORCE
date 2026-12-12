import { type IconComponent } from 'enjaz-force-ui/icon';
import { Tag } from 'enjaz-force-ui/primitives/data-display';
import { type ThemeColor } from 'enjaz-force-ui/theme';
import { isDefined } from 'enjaz-force-shared/utils';

type SelectDisplayProps = {
  color: ThemeColor | 'transparent';
  label: string;
  Icon?: IconComponent;
};

export const SelectDisplay = ({ color, label, Icon }: SelectDisplayProps) => (
  <Tag
    truncate={false}
    color={color}
    startIcon={isDefined(Icon) ? <Icon /> : undefined}
  >
    {label}
  </Tag>
);
