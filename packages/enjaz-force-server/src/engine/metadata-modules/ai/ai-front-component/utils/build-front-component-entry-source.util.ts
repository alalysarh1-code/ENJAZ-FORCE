import { PageLayoutType } from 'enjaz-force-shared/types';
import { z } from 'zod';

import { FRONT_COMPONENT_WRAPPER_NAME } from 'src/engine/metadata-modules/ai/ai-front-component/constants/front-component-wrapper-name.constant';
import { FrontComponentBuildException } from 'src/engine/metadata-modules/ai/ai-front-component/exceptions/front-component-build.exception';
import { type FrontComponentBuildInput } from 'src/engine/metadata-modules/ai/ai-front-component/types/front-component-build-input.type';

const frontComponentEntryOptionsSchema = z.object({
  pageLayoutType: z.enum([
    PageLayoutType.DASHBOARD,
    PageLayoutType.RECORD_PAGE,
  ]),
});

export const buildFrontComponentEntrySource = ({
  componentId,
  name,
  source,
  pageLayoutType,
}: FrontComponentBuildInput): string => {
  const parsedOptions = frontComponentEntryOptionsSchema.safeParse({
    pageLayoutType,
  });

  if (!parsedOptions.success) {
    throw new FrontComponentBuildException({
      message: parsedOptions.error.message,
      code: 'INVALID_SETTINGS',
    });
  }

  return `import { useSyncExternalStore as useEnjazForceSyncExternalStore } from 'react';
import { defineFrontComponent } from 'enjaz-force-sdk/define';
import {
  THEME_DARK as ENJAZ_FORCE_THEME_DARK,
  THEME_LIGHT as ENJAZ_FORCE_THEME_LIGHT,
  ThemeProvider as EnjazForceThemeProvider,
} from 'enjaz-force-ui/theme';
import { PageLayoutType as EnjazForcePageLayoutType } from 'enjaz-force-shared/types';
import 'enjaz-force-ui/style.css';
import 'enjaz-force-ui/theme-light.css';
${source}
const ENJAZ_FORCE_DARK_COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)';
function subscribeToEnjazForceColorScheme(onColorSchemeChange: () => void) {
  const mediaQueryList = window.matchMedia(ENJAZ_FORCE_DARK_COLOR_SCHEME_QUERY);
  mediaQueryList.addEventListener('change', onColorSchemeChange);
  return () => mediaQueryList.removeEventListener('change', onColorSchemeChange);
}
function getEnjazForceColorScheme(): 'light' | 'dark' {
  return window.matchMedia(ENJAZ_FORCE_DARK_COLOR_SCHEME_QUERY).matches ? 'dark' : 'light';
}
function ${FRONT_COMPONENT_WRAPPER_NAME}() {
  const colorScheme = useEnjazForceSyncExternalStore(subscribeToEnjazForceColorScheme, getEnjazForceColorScheme);
  return (
    <EnjazForceThemeProvider colorScheme={colorScheme} theme={colorScheme === 'dark' ? ENJAZ_FORCE_THEME_DARK : ENJAZ_FORCE_THEME_LIGHT}>
      <Component />
    </EnjazForceThemeProvider>
  );
}
export default defineFrontComponent({
  universalIdentifier: ${JSON.stringify(componentId)},
  name: ${JSON.stringify(name)},
  component: ${FRONT_COMPONENT_WRAPPER_NAME},
  widgetAvailability: { pageLayoutType: EnjazForcePageLayoutType.${parsedOptions.data.pageLayoutType} },
});
`;
};
