import { t } from 'enjaz-force-sdk/front-component';
import { isDefined } from 'enjaz-force-sdk/utils';
import { Status } from 'enjaz-force-ui/primitives/data-display';

import { type WhatsappHistoryImportState } from 'src/types/whatsapp-history-import-state.type';

type WhatsappHistoryImportStatusProps = {
  historyImport: WhatsappHistoryImportState | null;
  progress: number | undefined;
};

export const WhatsappHistoryImportStatus = ({
  historyImport,
  progress,
}: WhatsappHistoryImportStatusProps) => {
  if (historyImport?.status === 'FAILED') {
    return (
      <Status color="red" weight="medium">
        {t('Import failed')}
      </Status>
    );
  }

  if (historyImport?.status !== 'IMPORTING') {
    return null;
  }

  return (
    <Status color="turquoise" weight="medium" loading aria-live="polite">
      {isDefined(progress)
        ? t('Importing {progress}%', { progress })
        : t('Importing')}
    </Status>
  );
};
