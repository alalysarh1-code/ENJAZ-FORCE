import { useTranslate } from 'enjaz-force-sdk/front-component';
import { MetricRow } from 'enjaz-force-ui/components';
import { Button } from 'enjaz-force-ui/primitives/input';
import { Card } from 'enjaz-force-ui/primitives/surfaces';
import { Text } from 'enjaz-force-ui/primitives/typography';

import { type TeamsTranscriptHistoryView } from 'src/features/transcripts/front-components/types/teams-transcript-history-view.type';

type TranscriptImportHistoryCountSummaryProps = {
  view: Extract<TeamsTranscriptHistoryView, { kind: 'counted' }>;
  isSubmitting: boolean;
  onImport: () => void;
};

export const TranscriptImportHistoryCountSummary = ({
  view,
  isSubmitting,
  onImport,
}: TranscriptImportHistoryCountSummaryProps) => {
  const { t } = useTranslate();

  return (
    <>
      <Card.Root aria-label={t('Last {days} days', { days: view.days })}>
        <Card.Header>
          <Text size="sm" weight="medium" color="primary">
            {t('Last {days} days', { days: view.days })}
          </Text>
        </Card.Header>
        <Card.Content>
          <MetricRow value={view.transcriptCount}>
            {t('Transcripts found')}
          </MetricRow>
          <MetricRow value={view.alreadyImportedCount}>
            {t('Already in ENJAZ FORCE')}
          </MetricRow>
          <MetricRow value={view.deletedCount}>
            {t('Deleted in ENJAZ FORCE')}
          </MetricRow>
          <MetricRow value={view.toImportCount}>{t('To import')}</MetricRow>
        </Card.Content>
      </Card.Root>
      {view.toImportCount > 0 ? (
        <div>
          <Button
            type="button"
            variant="solid"
            color="accent"
            size="sm"
            disabled={isSubmitting}
            onClick={onImport}
          >
            {t('Import transcripts')}
          </Button>
          <Text size="sm" color="tertiary">
            {view.importEstimate.unit === 'minute'
              ? t('About {minutes} min', {
                  minutes: view.importEstimate.count,
                })
              : t('About {hours} h', { hours: view.importEstimate.count })}
          </Text>
        </div>
      ) : (
        <Text size="sm" color="secondary">
          {t('Nothing new to import.')}
        </Text>
      )}
    </>
  );
};
