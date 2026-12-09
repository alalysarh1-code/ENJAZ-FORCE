import { useLingui } from '@lingui/react/macro';
import { Status } from 'enjaz-force-ui/primitives/data-display';
import { Tooltip } from 'enjaz-force-ui/primitives/surfaces';

type SettingsSyncFailedStatusProps = {
  reason?: string;
};

export const SettingsSyncFailedStatus = ({
  reason,
}: SettingsSyncFailedStatusProps) => {
  const { t } = useLingui();

  return (
    <Tooltip content={reason}>
      <Status color="red" weight="medium">{t`Sync failed`}</Status>
    </Tooltip>
  );
};
