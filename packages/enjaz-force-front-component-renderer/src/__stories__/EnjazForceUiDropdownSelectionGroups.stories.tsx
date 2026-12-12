import { type Meta } from '@storybook/react-vite';

import {
  FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  resetFrontComponentStoryMocks,
} from '@/__stories__/shared/test-utils/createFrontComponentStoryMeta';
import { type EnjazForceUiGalleryStory as Story } from '@/__stories__/enjaz-force-ui-gallery/types/EnjazForceUiGalleryStory';
import { createGalleryStory } from '@/__stories__/enjaz-force-ui-gallery/utils/createGalleryStory';
import { dropdownSelectionGroupsTest } from '@/__stories__/enjaz-force-ui-gallery/utils/dropdownSelectionGroupsTest';
import { dropdownSelectionEventsTest } from '@/__stories__/enjaz-force-ui-gallery/utils/dropdownSelectionEventsTest';
import { FrontComponentRenderer } from '@/host/components/FrontComponentRenderer';

const meta: Meta<typeof FrontComponentRenderer> = {
  title: 'FrontComponent/ENJAZ FORCE UI Dropdown Selection Groups',
  component: FrontComponentRenderer,
  args: FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  beforeEach: resetFrontComponentStoryMocks,
};

export default meta;

export const SelectionGroupsReact: Story = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-dropdown',
  runtime: 'react',
  play: dropdownSelectionGroupsTest,
});

export const SelectionGroupsPreact: Story = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-dropdown',
  runtime: 'preact',
  play: dropdownSelectionGroupsTest,
});

export const SelectionEventsReact: Story = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-dropdown',
  runtime: 'react',
  play: dropdownSelectionEventsTest,
});

export const SelectionEventsPreact: Story = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-dropdown',
  runtime: 'preact',
  play: dropdownSelectionEventsTest,
});
