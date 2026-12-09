import { useState } from 'react';
import { defineFrontComponent } from 'enjaz-force-sdk/define';
import { Avatar, ColorSample, Tag } from 'enjaz-force-ui/primitives/data-display';
import { ListItem } from 'enjaz-force-ui/primitives/navigation';

import { EnjazForceUiGalleryCard } from '@/__stories__/shared/front-components/enjaz-force-ui-gallery-card';

const PickerListItemsExample = () => {
  const [assignee, setAssignee] = useState('');
  const [qualified, setQualified] = useState(false);
  const [changes, setChanges] = useState(0);

  return (
    <EnjazForceUiGalleryCard title="Picker rows">
      <div role="listbox" aria-label="Assignee">
        {['Alex Morgan', 'Sam Taylor'].map((name) => (
          <ListItem
            key={name}
            role="option"
            aria-label={name}
            aria-selected={assignee === name ? 'true' : 'false'}
            selected={assignee === name}
            indicator="check"
            startIcon={<Avatar name={name} size="md" />}
            description="Person"
            render={<button type="button" />}
            onClick={() => setAssignee(name)}
          >
            {name}
          </ListItem>
        ))}
      </div>
      <div role="listbox" aria-label="Tags" aria-multiselectable>
        <ListItem
          role="option"
          aria-selected={qualified ? 'true' : 'false'}
          selected={qualified}
          indicator="checkbox"
          render={<button type="button" />}
          onClick={() => {
            setQualified(!qualified);
            setChanges((count) => count + 1);
          }}
        >
          <Tag color="blue">Qualified</Tag>
        </ListItem>
        <ListItem
          role="option"
          aria-selected="false"
          disabled
          render={<button type="button" disabled />}
          aria-disabled="true"
          indicator="checkbox"
          startIcon={<ColorSample colorName="red" />}
          onClick={() => setChanges((count) => count + 1)}
        >
          Unavailable color
        </ListItem>
      </div>
      <p role="status">Changes: {changes}</p>
    </EnjazForceUiGalleryCard>
  );
};

export default defineFrontComponent({
  universalIdentifier: 'a7cde262-38e6-43dc-848a-2b421745515c',
  name: 'enjaz-force-ui-picker-list-items',
  description: 'Single and multiple selection rows in the sandbox',
  component: PickerListItemsExample,
});
