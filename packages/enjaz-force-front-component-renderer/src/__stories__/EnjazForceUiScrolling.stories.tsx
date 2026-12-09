import { type Meta } from '@storybook/react-vite';

import {
  FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  resetFrontComponentStoryMocks,
} from '@/__stories__/shared/test-utils/createFrontComponentStoryMeta';
import { type EnjazForceUiGalleryStory } from '@/__stories__/enjaz-force-ui-gallery/types/EnjazForceUiGalleryStory';
import { ScrollBoundaryDecorator } from '@/__stories__/enjaz-force-ui-gallery/components/ScrollBoundaryDecorator';
import { autocompleteFilterResetTest } from '@/__stories__/enjaz-force-ui-gallery/utils/autocompleteFilterResetTest';
import { autocompleteNestedRevealTest } from '@/__stories__/enjaz-force-ui-gallery/utils/autocompleteNestedRevealTest';
import { autocompleteRevealTest } from '@/__stories__/enjaz-force-ui-gallery/utils/autocompleteRevealTest';
import { createAutocompleteLongInputTest } from '@/__stories__/enjaz-force-ui-gallery/utils/createAutocompleteLongInputTest';
import { createGalleryStory } from '@/__stories__/enjaz-force-ui-gallery/utils/createGalleryStory';
import { selectAlignedOpenTest } from '@/__stories__/enjaz-force-ui-gallery/utils/selectAlignedOpenTest';
import { selectRevealTest } from '@/__stories__/enjaz-force-ui-gallery/utils/selectRevealTest';
import { tabsOverflowTest } from '@/__stories__/enjaz-force-ui-gallery/utils/tabsOverflowTest';
import { FrontComponentRenderer } from '@/host/components/FrontComponentRenderer';

const meta: Meta<typeof FrontComponentRenderer> = {
  title: 'FrontComponent/ENJAZ FORCE UI Scrolling',
  component: FrontComponentRenderer,
  parameters: { layout: 'centered' },
  args: FRONT_COMPONENT_STORY_DEFAULT_ARGS,
  beforeEach: resetFrontComponentStoryMocks,
};

export default meta;

export const AutocompleteRevealReact: EnjazForceUiGalleryStory = createGalleryStory(
  {
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'react',
    play: autocompleteRevealTest,
  },
);

export const AutocompleteRevealPreact: EnjazForceUiGalleryStory =
  createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'preact',
    play: autocompleteRevealTest,
  });

export const AutocompleteNestedRevealReact: EnjazForceUiGalleryStory =
  createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'react',
    play: autocompleteNestedRevealTest,
    decorators: [ScrollBoundaryDecorator],
  });

export const AutocompleteNestedRevealPreact: EnjazForceUiGalleryStory =
  createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'preact',
    play: autocompleteNestedRevealTest,
    decorators: [ScrollBoundaryDecorator],
  });

export const AutocompleteFilterResetReact: EnjazForceUiGalleryStory =
  createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'react',
    play: autocompleteFilterResetTest,
  });

export const AutocompleteFilterResetPreact: EnjazForceUiGalleryStory =
  createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'preact',
    play: autocompleteFilterResetTest,
  });

export const AutocompleteLongInputReact: EnjazForceUiGalleryStory =
  createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'react',
    play: createAutocompleteLongInputTest({ isTrusted: false }),
  });

export const AutocompleteLongInputPreact: EnjazForceUiGalleryStory =
  createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'preact',
    play: createAutocompleteLongInputTest({ isTrusted: false }),
  });

export const AutocompleteTrustedLongInputReact: EnjazForceUiGalleryStory = {
  ...createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'react',
    play: createAutocompleteLongInputTest({ isTrusted: true }),
  }),
  tags: ['!dev'],
};

export const AutocompleteTrustedLongInputPreact: EnjazForceUiGalleryStory = {
  ...createGalleryStory({
    frontComponentBundleName: 'enjaz-force-ui-autocomplete-scrolling',
    runtime: 'preact',
    play: createAutocompleteLongInputTest({ isTrusted: true }),
  }),
  tags: ['!dev'],
};

export const SelectRevealReact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-select-scrolling',
  runtime: 'react',
  play: selectRevealTest,
});

export const SelectRevealPreact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-select-scrolling',
  runtime: 'preact',
  play: selectRevealTest,
});

export const SelectAlignedOpenReact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-select-scrolling',
  runtime: 'react',
  play: selectAlignedOpenTest,
});

export const SelectAlignedOpenPreact: EnjazForceUiGalleryStory = createGalleryStory(
  {
    frontComponentBundleName: 'enjaz-force-ui-select-scrolling',
    runtime: 'preact',
    play: selectAlignedOpenTest,
  },
);

export const TabsOverflowReact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-tabs-scrolling',
  runtime: 'react',
  play: tabsOverflowTest,
});

export const TabsOverflowPreact: EnjazForceUiGalleryStory = createGalleryStory({
  frontComponentBundleName: 'enjaz-force-ui-tabs-scrolling',
  runtime: 'preact',
  play: tabsOverflowTest,
});
