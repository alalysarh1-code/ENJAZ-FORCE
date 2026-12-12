import { type EnjazForceUiGalleryPlayFunction } from '@/__stories__/enjaz-force-ui-gallery/types/EnjazForceUiGalleryPlayFunction';
import { type EnjazForceUiGalleryStory } from '@/__stories__/enjaz-force-ui-gallery/types/EnjazForceUiGalleryStory';
import { getBuiltStoryComponentPathForRender } from '@/__stories__/utils/getBuiltStoryComponentPathForRender';

type CreateGalleryStoryOptions = {
  frontComponentBundleName: string;
  runtime: 'react' | 'preact';
  play?: EnjazForceUiGalleryPlayFunction;
  decorators?: EnjazForceUiGalleryStory['decorators'];
};

export const createGalleryStory = ({
  frontComponentBundleName,
  runtime,
  play,
  decorators,
}: CreateGalleryStoryOptions): EnjazForceUiGalleryStory => ({
  args: {
    componentUrl: getBuiltStoryComponentPathForRender(
      `${frontComponentBundleName}.front-component`,
      runtime,
    ),
  },
  play,
  decorators,
});
