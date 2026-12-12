import { StackIcon } from 'enjaz-force-ui/components/data-display';
import { IconStack2, type IconComponent } from 'enjaz-force-ui/icon';
import { Avatar } from 'enjaz-force-ui/primitives/data-display';
import { useTheme } from 'enjaz-force-ui/theme';

type ScopedRelationColumnIconProps = {
  Icon: IconComponent;
};

export const ScopedRelationColumnIcon = ({
  Icon,
}: ScopedRelationColumnIconProps) => {
  const theme = useTheme();

  return (
    <StackIcon
      icon={<Icon size={theme.icon.size.md} stroke={theme.icon.stroke.sm} />}
      stackedIcon={
        <Avatar
          size="xs"
          variant="outline"
          color={theme.font.color.secondary}
          backgroundColor={theme.background.primary}
          borderColor={theme.border.color.medium}
          fallbackProps={{ children: <IconStack2 /> }}
        />
      }
    />
  );
};
