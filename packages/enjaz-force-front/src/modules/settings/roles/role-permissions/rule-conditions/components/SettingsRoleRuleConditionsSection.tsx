/* @license Enterprise */

import { styled } from '@linaria/react';
import { Section } from 'enjaz-force-ui/components/layout';
import { IconArrowUp, IconLock } from 'enjaz-force-ui/icon';
import { Card } from 'enjaz-force-ui/primitives/surfaces';

import { billingState } from '@/client-config/states/billingState';
import { type EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { SettingsOptionCardContentButton } from '@/settings/components/SettingsOptions/SettingsOptionCardContentButton';
import { SettingsRoleRuleConditionFilterBuilder } from '@/settings/roles/role-permissions/rule-conditions/components/SettingsRoleRuleConditionFilterBuilder';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { SettingsPath } from 'enjaz-force-shared/types';
import { Button } from 'enjaz-force-ui/primitives/input';
import { themeCssVariables } from 'enjaz-force-ui/theme';
import { useNavigateSettings } from '~/hooks/useNavigateSettings';
import { OrganizationAdornment } from '@/settings/enterprise/components/OrganizationAdornment';
import { useLingui } from '@lingui/react/macro';

const StyledContent = styled.div`
  padding-bottom: ${themeCssVariables.spacing[2]};
`;

type SettingsRoleRuleConditionsSectionProps = {
  objectMetadataItem: EnrichedObjectMetadataItem;
  roleId: string;
  rowLevelPermissionRuleId: string;
  hasOrganizationPlan: boolean;
};

export const SettingsRoleRuleConditionsSection = ({
  objectMetadataItem,
  roleId,
  rowLevelPermissionRuleId,
  hasOrganizationPlan,
}: SettingsRoleRuleConditionsSectionProps) => {
  const { t } = useLingui();
  const navigateSettings = useNavigateSettings();
  const billing = useAtomStateValue(billingState);
  const isBillingEnabled = billing?.isBillingEnabled ?? false;
  const objectLabelPlural = objectMetadataItem.labelPlural.toLocaleLowerCase();

  if (!hasOrganizationPlan) {
    return (
      <Section.Root>
        <Section.Header
          title={t`Condition`}
          description={t`Which ${objectLabelPlural} this record-level permission applies to. Me is the person viewing.`}
          actions={<OrganizationAdornment />}
        />
        <Card.Root>
          <SettingsOptionCardContentButton
            Icon={IconLock}
            title={t`Upgrade to access`}
            description={t`This feature is part of the Organization plan`}
            Button={
              <Button
                size="sm"
                startIcon={<IconArrowUp />}
                onClick={() =>
                  navigateSettings(
                    isBillingEnabled
                      ? SettingsPath.BillingPlans
                      : SettingsPath.AdminPanelOrganization,
                  )
                }
                variant="solid"
                color="accent"
              >{t`Upgrade`}</Button>
            }
          />
        </Card.Root>
      </Section.Root>
    );
  }

  return (
    <Section.Root>
      <Section.Header
        title={t`Condition`}
        description={t`Which ${objectLabelPlural} this record-level permission applies to. Me is the person viewing.`}
      />
      <StyledContent>
        <SettingsRoleRuleConditionFilterBuilder
          roleId={roleId}
          rowLevelPermissionRuleId={rowLevelPermissionRuleId}
          objectMetadataItem={objectMetadataItem}
        />
      </StyledContent>
    </Section.Root>
  );
};
