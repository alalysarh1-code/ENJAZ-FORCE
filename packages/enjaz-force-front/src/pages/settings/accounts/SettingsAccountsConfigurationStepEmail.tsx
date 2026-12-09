import { Trans, useLingui } from '@lingui/react/macro';

import { type MessageChannel } from '@/accounts/types/MessageChannel';
import { SettingsAccountsMessageChannelDetails } from '@/settings/accounts/components/SettingsAccountsMessageChannelDetails';
import { useAccountsSettingsBreadcrumbLink } from '@/settings/app-preferences/hooks/useAccountsSettingsBreadcrumbLink';
import { SettingsPageContainer } from '@/settings/components/SettingsPageContainer';
import { SettingsPageLayout } from '@/settings/components/layout/SettingsPageLayout';
import { SettingsPath } from 'enjaz-force-shared/types';
import { getSettingsPath } from 'enjaz-force-shared/utils';
import { IconChevronRight, IconPlus } from 'enjaz-force-ui/icon';
import { Button } from 'enjaz-force-ui/primitives/input';

type SettingsAccountsConfigurationStepEmailProps = {
  messageChannel: MessageChannel;
  hasNextStep: boolean;
  isSubmitting: boolean;
  onNext: () => void;
  onAddAccount: () => void;
};

export const SettingsAccountsConfigurationStepEmail = ({
  messageChannel,
  hasNextStep,
  isSubmitting,
  onNext,
  onAddAccount,
}: SettingsAccountsConfigurationStepEmailProps) => {
  const { t } = useLingui();
  const accountsBreadcrumbLink = useAccountsSettingsBreadcrumbLink();

  return (
    <SettingsPageLayout
      title={t`1. Email`}
      links={[
        {
          children: <Trans>User</Trans>,
          href: getSettingsPath(SettingsPath.ProfilePage),
        },
        accountsBreadcrumbLink,
        {
          children: t`1. Email`,
        },
      ]}
      actionButton={
        hasNextStep ? (
          <Button
            startIcon={<IconChevronRight />}
            size="sm"
            onClick={onNext}
            disabled={isSubmitting}
            variant="outline"
            color="accent"
          >{t`Next`}</Button>
        ) : (
          <Button
            startIcon={<IconPlus />}
            size="sm"
            onClick={onAddAccount}
            disabled={isSubmitting}
            variant="solid"
            color="accent"
          >{t`Add account`}</Button>
        )
      }
    >
      <SettingsPageContainer>
        <SettingsAccountsMessageChannelDetails
          messageChannel={messageChannel}
        />
      </SettingsPageContainer>
    </SettingsPageLayout>
  );
};
