import { isNonEmptyString } from '@sniptt/guards';
import { isDefined } from 'enjaz-force-shared/utils';

import { ENJAZ_FORCE_UI_CASCADE_LAYER_NAME } from '@/host/constants/EnjazForceUiCascadeLayerName';

const ANONYMOUS_IMPORT_LAYER_PREFIX = 'anonymous-';

export const getEnjazForceUiCascadeLayerName = (
  layerName: string | null,
): string => {
  if (!isDefined(layerName)) {
    return ENJAZ_FORCE_UI_CASCADE_LAYER_NAME;
  }

  if (!isNonEmptyString(layerName)) {
    const anonymousLayerIdentifier = crypto
      .getRandomValues(new Uint32Array(4))
      .join('-');

    return `${ENJAZ_FORCE_UI_CASCADE_LAYER_NAME}.${ANONYMOUS_IMPORT_LAYER_PREFIX}${anonymousLayerIdentifier}`;
  }

  const isEnjazForceUiLayer =
    layerName === ENJAZ_FORCE_UI_CASCADE_LAYER_NAME ||
    layerName.startsWith(`${ENJAZ_FORCE_UI_CASCADE_LAYER_NAME}.`);

  return isEnjazForceUiLayer
    ? layerName
    : `${ENJAZ_FORCE_UI_CASCADE_LAYER_NAME}.${layerName}`;
};
