import { isDefined } from 'enjaz-force-shared/utils';
import { IconHash } from 'enjaz-force-ui/icon';
import { useIcons } from 'enjaz-force-ui/icon/provider';

export const useAiChatChannelIcon = (icon: string | null | undefined) => {
  const { getIcons } = useIcons();

  return (isDefined(icon) ? getIcons()[icon] : undefined) ?? IconHash;
};
