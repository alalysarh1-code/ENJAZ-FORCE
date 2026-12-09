import { t } from '@lingui/core/macro';
import { useEffect } from 'react';
import { isDefined } from 'enjaz-force-shared/utils';
import { useToast } from 'enjaz-force-ui/components/feedback';

type FrontComponentLoadErrorToastEffectProps = {
  errorMessage?: string;
};

export const FrontComponentLoadErrorToastEffect = ({
  errorMessage,
}: FrontComponentLoadErrorToastEffectProps) => {
  const { enqueueToast } = useToast();

  useEffect(() => {
    if (isDefined(errorMessage)) {
      enqueueToast({
        status: 'error',
        children: t`Failed to load front component: ${errorMessage}`,
      });
    }
  }, [errorMessage, enqueueToast]);

  return null;
};
