import { useState } from 'react';
import { defineFrontComponent } from 'enjaz-force-sdk/define';
import { openCommandConfirmationModal } from 'enjaz-force-sdk/front-component';
import { Button } from 'enjaz-force-ui/primitives/input';
import { Text } from 'enjaz-force-ui/primitives/typography';

import { EnjazForceUiGalleryCard } from '@/__stories__/shared/front-components/enjaz-force-ui-gallery-card';

const DialogExample = () => {
  const [status, setStatus] = useState('idle');

  const handleRequestConfirmation = async () => {
    setStatus('requested');
    const result = await openCommandConfirmationModal({
      title: 'Update account',
      subtitle: 'Confirm the account changes.',
      confirmButtonText: 'Update',
    });
    setStatus(result);
  };

  return (
    <EnjazForceUiGalleryCard title="Host dialog">
      <Text>Front components request dialogs through the SDK host API.</Text>
      <Button
        onClick={handleRequestConfirmation}
        disabled={status === 'requested'}
      >
        Update account
      </Button>
      <Text role="status">Confirmation: {status}</Text>
    </EnjazForceUiGalleryCard>
  );
};

export default defineFrontComponent({
  universalIdentifier: 'test-20ui0-0000-0000-0000-000000000111',
  name: 'enjaz-force-ui-dialog',
  description: 'Requests a host-owned confirmation through the SDK dialog API',
  component: DialogExample,
});
