import { UI_SCALE_VALUES } from 'enjaz-force-shared/constants';
import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import { type UiScale } from '@/ui/theme/types/UiScale';
import { doNotTranslate } from 'enjaz-force-shared/i18n';

export const persistedUiScaleStepState = createAtomState<UiScale>({
  key: 'persistedUiScaleStepState',
  defaultValue: doNotTranslate('Default'),
  useLocalStorage: true,
  validateInitFn: (step) =>
    UI_SCALE_VALUES.some((uiScaleValue) => uiScaleValue === step),
});
