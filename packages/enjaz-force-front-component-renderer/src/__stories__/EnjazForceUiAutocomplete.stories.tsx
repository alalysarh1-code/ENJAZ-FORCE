import { type Meta } from '@storybook/react-vite';

import {
  FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  resetFrontComponentStoryMocks,
} from '@/__stories__/shared/test-utils/createFrontComponentStoryMeta';
import { type EnjazForceUiGalleryStory } from '@/__stories__/enjaz-force-ui-gallery/types/EnjazForceUiGalleryStory';
import { autocompleteCompositionTest } from '@/__stories__/enjaz-force-ui-gallery/utils/autocompleteCompositionTest';
import { autocompleteDismissalTest } from '@/__stories__/enjaz-force-ui-gallery/utils/autocompleteDismissalTest';
import { autocompleteEmptyTest } from '@/__stories__/enjaz-force-ui-gallery/utils/autocompleteEmptyTest';
import { autocompleteInputTest } from '@/__stories__/enjaz-force-ui-gallery/utils/autocompleteInputTest';
import { autocompletePartsTest } from '@/__stories__/enjaz-force-ui-gallery/utils/autocompletePartsTest';
import { createGalleryStory } from '@/__stories__/enjaz-force-ui-gallery/utils/createGalleryStory';
import { FrontComponentRenderer } from '@/host/components/FrontComponentRenderer';

const meta: Meta<typeof FrontComponentRenderer> = {
  title: 'FrontComponent/ENJAZ FORCE UI Autocomplete',
  component: FrontComponentRenderer,
  parameters: { layout: 'centered' },
  args: FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  beforeEach: resetFrontComponentStoryMocks,
};

export default meta;

export const InputReact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete',
  runtime: 'react',
  play: autocompleteInputTest,
});

export const InputPreact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete',
  runtime: 'preact',
  play: autocompleteInputTest,
});

export const CompositionReact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete',
  runtime: 'react',
  play: autocompleteCompositionTest,
});

export const CompositionPreact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete',
  runtime: 'preact',
  play: autocompleteCompositionTest,
});

export const EmptyReact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete',
  runtime: 'react',
  play: autocompleteEmptyTest,
});

export const EmptyPreact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete',
  runtime: 'preact',
  play: autocompleteEmptyTest,
});

export const PartsReact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete-parts',
  runtime: 'react',
  play: autocompletePartsTest,
});

export const PartsPreact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete-parts',
  runtime: 'preact',
  play: autocompletePartsTest,
});

export const DismissalReact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete-parts',
  runtime: 'react',
  play: autocompleteDismissalTest,
});

export const DismissalPreact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-autocomplete-parts',
  runtime: 'preact',
  play: autocompleteDismissalTest,
});
