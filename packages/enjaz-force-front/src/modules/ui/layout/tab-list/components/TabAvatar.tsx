import { type SingleTabProps } from '@/ui/layout/tab-list/types/SingleTabProps';
import { isDefined } from 'enjaz-force-shared/utils';
import { Avatar } from 'enjaz-force-ui/primitives/data-display';
import { useTheme } from 'enjaz-force-ui/theme';
import { getAbsoluteImageUrl } from '~/utils/image/getAbsoluteImageUrl';

export const TabAvatar = ({ tab }: { tab: SingleTabProps }) => {
  const theme = useTheme();

  if (isDefined(tab.logo)) {
    return (
      <Avatar
        src={getAbsoluteImageUrl(tab.logo)}
        size="md"
        name={tab.title}
        colorSeed={tab.colorSeed}
      />
    );
  }
  return (
    tab.Icon && (
      <tab.Icon
        size={theme.icon.size.md}
        color={
          tab.disabled ? theme.font.color.tertiary : theme.font.color.secondary
        }
        stroke={theme.icon.stroke.md}
      />
    )
  );
};
