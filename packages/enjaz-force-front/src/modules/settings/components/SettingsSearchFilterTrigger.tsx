import { useLingui } from '@lingui/react/macro';
import { IconButton } from 'enjaz-force-ui/components/input';
import { Dropdown } from 'enjaz-force-ui/components/navigation';
import { IconFilter } from 'enjaz-force-ui/icon';

type SettingsSearchFilterTriggerProps = {
  ariaLabel?: string;
};

export const SettingsSearchFilterTrigger = ({
  ariaLabel,
}: SettingsSearchFilterTriggerProps) => {
  const { t } = useLingui();

  return (
    <Dropdown.Trigger
      render={
        <IconButton aria-label={ariaLabel ?? t`Filter`}>
          <IconFilter />
        </IconButton>
      }
    />
  );
};
