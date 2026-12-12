import { ColoredIcon } from '@/ui/icon/components/ColoredIcon';
import { isDefined } from 'enjaz-force-shared/utils';
import { type IconComponent } from 'enjaz-force-ui/icon';
import { type ThemeColor, useTheme } from 'enjaz-force-ui/theme';

type SelectOptionIconProps = {
  Icon?: IconComponent | null;
  color?: ThemeColor | null;
};

export const SelectOptionIcon = ({ Icon, color }: SelectOptionIconProps) => {
  const theme = useTheme();

  if (!isDefined(Icon)) {
    return null;
  }

  if (isDefined(color)) {
    return (
      <ColoredIcon Icon={Icon} color={color} stroke={theme.icon.stroke.sm} />
    );
  }

  return <Icon size={theme.icon.size.md} stroke={theme.icon.stroke.sm} />;
};
