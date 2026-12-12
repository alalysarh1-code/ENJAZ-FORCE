import { NavigationButton } from '@/ui/input/components/NavigationButton';

import { isDDLLockedState } from '@/client-config/states/isDDLLockedState';
import { useFilteredObjectMetadataItems } from '@/object-metadata/hooks/useFilteredObjectMetadataItems';
import { SettingsPageLayout } from '@/settings/components/layout/SettingsPageLayout';
import { SettingsDiscoveryHeroCard } from '@/settings/components/SettingsDiscoveryHeroCard';
import { SettingsPageContainer } from '@/settings/components/SettingsPageContainer';
import DarkCoverImage from '@/settings/data-model/assets/cover-dark.png';
import LightCoverImage from '@/settings/data-model/assets/cover-light.png';
import { SETTINGS_DATA_MODEL_PAGE } from '@/settings/data-model/constants/SettingsDataModelPage';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { useLingui } from '@lingui/react/macro';
import { SettingsPath } from 'enjaz-force-shared/types';
import { getSettingsPath } from 'enjaz-force-shared/utils';
import { Section } from 'enjaz-force-ui/components/layout';
import { IconEye, IconPlus, IconSparkle2 } from 'enjaz-force-ui/icon';
import { Button } from 'enjaz-force-ui/primitives/input';
import { SettingsObjectTable } from '~/pages/settings/data-model/SettingsObjectTable';

const SETTINGS_DATA_MODEL_HERO_INSTANCE_ID_PREFIX = 'settings-data-model-hero';

export const SettingsObjects = () => {
  const { t } = useLingui();

  const { objectMetadataItems } = useFilteredObjectMetadataItems();
  const isDDLLocked = useAtomStateValue(isDDLLockedState);

  const heroTabs = [
    {
      id: 'data_model_walkthrough',
      title: t`Walkthrough`,
      Icon: IconSparkle2,
      vimeoId: '1217964359',
      hasSound: true,
    },
  ];

  return (
    <SettingsPageLayout
      title={t(SETTINGS_DATA_MODEL_PAGE.label)}
      actionButton={
        isDDLLocked ? (
          <Button
            startIcon={<IconPlus />}
            size="sm"
            disabled
            variant="solid"
            color="accent"
          >{t`Add object`}</Button>
        ) : (
          <NavigationButton
            to={getSettingsPath(SettingsPath.NewObject)}
            startIcon={<IconPlus />}
            size="sm"
            variant="solid"
            color="accent"
          >{t`Add object`}</NavigationButton>
        )
      }
      links={[
        {
          children: t`Workspace`,
          href: getSettingsPath(SettingsPath.General),
        },
        { children: t`Objects` },
      ]}
    >
      <SettingsPageContainer>
        <Section.Root>
          <SettingsDiscoveryHeroCard
            lightSrc={LightCoverImage}
            darkSrc={DarkCoverImage}
            instanceIdPrefix={SETTINGS_DATA_MODEL_HERO_INSTANCE_ID_PREFIX}
            tabs={heroTabs}
            playButtonAriaLabel={t`Watch data model demo`}
          />
        </Section.Root>
        <Section.Root>
          <Section.Header
            title={t`Objects`}
            description={t`Manage objects, fields and relationships`}
          />
          <SettingsObjectTable objectMetadataItems={objectMetadataItems} />
        </Section.Root>
        <Section.Root>
          <Section.Header
            title={t`Visualize data model`}
            description={t`See your data structure as an interactive diagram`}
          />
          <NavigationButton
            to={getSettingsPath(SettingsPath.ObjectOverview)}
            size="md"
            startIcon={<IconEye />}
            variant="outline"
          >{t`Visualize`}</NavigationButton>
        </Section.Root>
      </SettingsPageContainer>
    </SettingsPageLayout>
  );
};
