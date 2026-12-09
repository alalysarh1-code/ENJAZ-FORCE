import { isNonEmptyString } from '@sniptt/guards';
import { DEFAULT_FIELD_WIDGET_IS_UI_EDITABLE } from 'enjaz-force-shared/constants';
import { type PageLayoutType } from 'enjaz-force-shared/types';
import {
  getRecordTableWidgetIsUIEditable,
  isDefined,
  isRecordTableWidgetContentEditingSupported,
} from 'enjaz-force-shared/utils';

import { type FlatView } from 'src/engine/metadata-modules/flat-view/types/flat-view.type';
import { WidgetConfigurationType } from 'src/engine/metadata-modules/page-layout-widget/enums/widget-configuration-type.type';
import { type AllPageLayoutWidgetConfiguration } from 'src/engine/metadata-modules/page-layout-widget/types/all-page-layout-widget-configuration.type';

export const getPageLayoutWidgetInlineEditingSetting = ({
  configuration,
  view,
  pageLayoutType,
}: {
  configuration: AllPageLayoutWidgetConfiguration;
  view: FlatView | null;
  pageLayoutType: PageLayoutType;
}): boolean | null => {
  if (!isRecordTableWidgetContentEditingSupported(view?.type)) {
    return null;
  }
  switch (configuration.configurationType) {
    case WidgetConfigurationType.FIELD:
      return isDefined(view)
        ? (configuration.isUIEditable ?? DEFAULT_FIELD_WIDGET_IS_UI_EDITABLE)
        : null;
    case WidgetConfigurationType.RECORD_TABLE:
      return isNonEmptyString(configuration.viewId) && !isDefined(view)
        ? null
        : getRecordTableWidgetIsUIEditable({ configuration, pageLayoutType });
    default:
      return null;
  }
};
