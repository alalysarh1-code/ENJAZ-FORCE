import { errorHandler } from '@/__stories__/shared/test-utils/createFrontComponentStoryMeta';
import { INTERACTION_TIMEOUT } from '@/__stories__/shared/test-utils/timeouts';
import { type EnjazForceUiGalleryPlayFunction } from '@/__stories__/enjaz-force-ui-gallery/types/EnjazForceUiGalleryPlayFunction';
import { expectSliderGalleryMounted } from '@/__stories__/enjaz-force-ui-gallery/utils/expectSliderGalleryMounted';
import { expect, waitFor } from 'storybook/test';

export const sliderTest: EnjazForceUiGalleryPlayFunction = async ({
  canvasElement,
}) => {
  const slider = await expectSliderGalleryMounted(canvasElement);

  await waitFor(() => expect(slider).toBeVisible(), {
    timeout: INTERACTION_TIMEOUT,
  });
  expect(errorHandler).not.toHaveBeenCalled();
};
