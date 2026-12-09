import { type Meta } from '@storybook/react-vite';

import {
  FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  resetFrontComponentStoryMocks,
} from '@/__stories__/shared/test-utils/createFrontComponentStoryMeta';
import { type EnjazForceUiGalleryStory as Story } from '@/__stories__/enjaz-force-ui-gallery/types/EnjazForceUiGalleryStory';
import { countrySelectTest } from '@/__stories__/enjaz-force-ui-gallery/utils/countrySelectTest';
import { createGalleryStory } from '@/__stories__/enjaz-force-ui-gallery/utils/createGalleryStory';
import { FrontComponentRenderer } from '@/host/components/FrontComponentRenderer';

const meta: Meta<typeof FrontComponentRenderer> = {
  title: 'FrontComponent/ENJAZ FORCE UI Country Select',
  component: FrontComponentRenderer,
  args: FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  beforeEach: resetFrontComponentStoryMocks,
};

export default meta;

export const CountrySelectReact: Story = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-country-select',
  runtime: 'react',
  play: countrySelectTest,
});

export const CountrySelectPreact: Story = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-country-select',
  runtime: 'preact',
  play: countrySelectTest,
});
