import { defineFrontComponent } from 'enjaz-force-sdk/define';

import { EnjazForceUiGalleryCard } from '@/__stories__/shared/front-components/enjaz-force-ui-gallery-card';
import { TabButtonContractsExample } from '@/__stories__/enjaz-force-ui-gallery/tab-button-contracts-example';
import { TabsContractsExample } from '@/__stories__/enjaz-force-ui-gallery/tabs-contracts-example';

const TabsExample = () => (
  <EnjazForceUiGalleryCard title="Tabs">
    <TabsContractsExample />
    <TabButtonContractsExample />
  </EnjazForceUiGalleryCard>
);

export default defineFrontComponent({
  universalIdentifier: '4d23e9af-7cb3-4e4a-bbca-8e960f840004',
  name: 'enjaz-force-ui-tabs',
  description: 'Tabs panels, keyboard selection, and route or action controls',
  component: TabsExample,
});
