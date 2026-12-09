import { NavigationDrawerAnimatedCollapseWrapper } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerAnimatedCollapseWrapper';
import { NavigationDrawerOpenedSectionCollapsible } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerOpenedSectionCollapsible';
import { NavigationDrawerItem } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerItem';
import { NavigationDrawerSection } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerSection';
import { NavigationDrawerSectionTitle } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerSectionTitle';
import { useLingui } from '@lingui/react/macro';
import { useMatch } from 'react-router-dom';
import { AppPath } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';
import { IconRocket, type TablerIconsProps } from 'enjaz-force-ui/icon';
import { useTheme } from 'enjaz-force-ui/theme';

export const GettingStartedOpenedSection = () => {
  const { t } = useLingui();
  const theme = useTheme();
  const isGettingStartedPageOpen = isDefined(useMatch(AppPath.GettingStarted));

  return (
    <NavigationDrawerOpenedSectionCollapsible isOpen={isGettingStartedPageOpen}>
      <NavigationDrawerSection>
        <NavigationDrawerAnimatedCollapseWrapper>
          <NavigationDrawerSectionTitle label={t`Opened`} />
        </NavigationDrawerAnimatedCollapseWrapper>
        <NavigationDrawerItem
          label={t`Getting started`}
          to={AppPath.GettingStarted}
          Icon={({ size, stroke }: TablerIconsProps) => (
            <IconRocket
              size={size}
              stroke={stroke}
              color={theme.tag.text.purple}
            />
          )}
          active={isGettingStartedPageOpen}
        />
      </NavigationDrawerSection>
    </NavigationDrawerOpenedSectionCollapsible>
  );
};
