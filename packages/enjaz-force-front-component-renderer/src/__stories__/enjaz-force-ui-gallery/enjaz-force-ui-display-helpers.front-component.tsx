import { defineFrontComponent } from 'enjaz-force-sdk/define';
import { Text } from 'enjaz-force-ui/primitives/typography';

import { EnjazForceUiGalleryCard } from '@/__stories__/shared/front-components/enjaz-force-ui-gallery-card';

const DisplayHelpers = () => (
  <EnjazForceUiGalleryCard title="Text and display helpers">
    <Text render={<p />} truncate style={{ width: 160 }}>
      A long account name that should truncate
    </Text>
    <Text lineClamp={2} style={{ width: 160 }}>
      A longer account description that spans several lines and should be
      clamped to two lines.
    </Text>
    <Text truncate style={{ maxWidth: 120 }}>
      An overflowing reference number
    </Text>
    <Text truncate>1234.5</Text>
    <Text truncate>{'{"active":true}'}</Text>
    <Text truncate>Account description</Text>
  </EnjazForceUiGalleryCard>
);

export default defineFrontComponent({
  universalIdentifier: '4d23e9af-7cb3-4e4a-bbca-8e960f840002',
  name: 'enjaz-force-ui-display-helpers',
  description: 'Text and migrated display helpers in the sandbox',
  component: DisplayHelpers,
});
