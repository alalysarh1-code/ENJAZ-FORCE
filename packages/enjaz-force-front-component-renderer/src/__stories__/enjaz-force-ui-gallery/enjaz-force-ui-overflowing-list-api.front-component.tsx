import { defineFrontComponent } from 'enjaz-force-sdk/define';

import { EnjazForceUiGalleryCard } from '../shared/front-components/enjaz-force-ui-gallery-card';
import { OverflowingListApiExample } from './components/OverflowingListApiExample';

const OverflowingListApi = () => (
  <EnjazForceUiGalleryCard title="Overflowing list API">
    <OverflowingListApiExample />
  </EnjazForceUiGalleryCard>
);

export default defineFrontComponent({
  universalIdentifier: '652141f6-6f4f-4f7b-9333-8c71b2f0b84e',
  name: 'enjaz-force-ui-overflowing-list-api',
  description: 'Controlled popup state, native composition and caller events',
  component: OverflowingListApi,
});
