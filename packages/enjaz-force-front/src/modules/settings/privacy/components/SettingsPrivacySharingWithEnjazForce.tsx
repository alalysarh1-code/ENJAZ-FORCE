import { useLingui } from '@lingui/react/macro';
import { Section } from 'enjaz-force-ui/components/layout';
import { IconChartLine } from 'enjaz-force-ui/icon';
import { Card } from 'enjaz-force-ui/primitives/surfaces';

import { getWorkspaceAiDataPolicy } from '@/ai/utils/getWorkspaceAiDataPolicy';
import { currentWorkspaceState } from '@/auth/states/currentWorkspaceState';
import { SettingsOptionCardContentSwitch } from '@/settings/components/SettingsOptions/SettingsOptionCardContentSwitch';
import { useIsEnjazForceCloud } from '@/settings/privacy/hooks/useIsEnjazForceCloud';
import { useUpdateWorkspaceAiDataPolicyField } from '@/settings/privacy/hooks/useUpdateWorkspaceAiDataPolicyField';
import { ImpersonationSwitch } from '@/settings/workspace/components/ImpersonationSwitch';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';

export const SettingsPrivacySharingWithEnjazForce = () => {
  const { t } = useLingui();
  const isEnjazForceCloud = useIsEnjazForceCloud();
  const currentWorkspace = useAtomStateValue(currentWorkspaceState);
  const { updateWorkspaceAiDataPolicyField } =
    useUpdateWorkspaceAiDataPolicyField();

  return (
    <Section.Root>
      <Section.Header
        title={t`Sharing with ENJAZ FORCE`}
        description={t`Choose what ENJAZ FORCE can access to support you and improve the product.`}
      />
      <Card.Root>
        <ImpersonationSwitch divider={isEnjazForceCloud} />
        {isEnjazForceCloud && (
          <SettingsOptionCardContentSwitch
            Icon={IconChartLine}
            title={t`Help improve ENJAZ FORCE`}
            description={t`Share session replays and AI conversations to help us improve ENJAZ FORCE`}
            checked={
              getWorkspaceAiDataPolicy(currentWorkspace)
                .isProductImprovementDataSharingEnabled
            }
            onChange={(checked) =>
              updateWorkspaceAiDataPolicyField({
                field: 'isProductImprovementDataSharingEnabled',
                value: checked,
              })
            }
          />
        )}
      </Card.Root>
    </Section.Root>
  );
};
