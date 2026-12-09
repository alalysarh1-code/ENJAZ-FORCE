import { useLingui } from '@lingui/react/macro';
import { LightIconButton } from 'enjaz-force-ui/components/input';
import { IconPlus } from 'enjaz-force-ui/icon';

import { useSwitchToNewAiChat } from '@/ai-chat/composer/hooks/useSwitchToNewAiChat';

type InboxNewDirectMessageButtonProps = {
  shouldOpenInFullPage: boolean;
};

export const InboxNewDirectMessageButton = ({
  shouldOpenInFullPage,
}: InboxNewDirectMessageButtonProps) => {
  const { t } = useLingui();
  const { switchToNewAiChat } = useSwitchToNewAiChat({ shouldOpenInFullPage });

  return (
    <LightIconButton
      emphasis="subtle"
      aria-label={t`New direct message`}
      onClick={() => switchToNewAiChat({ directMessageWorkspaceMemberIds: [] })}
    >
      <IconPlus />
    </LightIconButton>
  );
};
