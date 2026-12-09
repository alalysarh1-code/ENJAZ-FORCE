import { type Meta } from '@storybook/react-vite';

import {
  FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  resetFrontComponentStoryMocks,
} from '@/__stories__/shared/test-utils/createFrontComponentStoryMeta';
import { type EnjazForceUiGalleryStory as Story } from '@/__stories__/enjaz-force-ui-gallery/types/EnjazForceUiGalleryStory';
import { avatarGroupTest } from '@/__stories__/enjaz-force-ui-gallery/utils/avatarGroupTest';
import { createGalleryStory } from '@/__stories__/enjaz-force-ui-gallery/utils/createGalleryStory';
import { FrontComponentRenderer } from '@/host/components/FrontComponentRenderer';

const meta: Meta<typeof FrontComponentRenderer> = {
  title: 'FrontComponent/ENJAZ FORCE UI AvatarGroup',
  component: FrontComponentRenderer,
  args: FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  beforeEach: resetFrontComponentStoryMocks,
};

export default meta;

export const AvatarGroupReact: Story = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-avatar-group',
  runtime: 'react',
  play: avatarGroupTest,
});

export const AvatarGroupPreact: Story = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-avatar-group',
  runtime: 'preact',
  play: avatarGroupTest,
});
