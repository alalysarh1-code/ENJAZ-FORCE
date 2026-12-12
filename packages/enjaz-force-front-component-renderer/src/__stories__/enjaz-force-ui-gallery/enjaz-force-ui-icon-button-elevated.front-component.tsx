import { useState } from 'react';
import { defineFrontComponent } from 'enjaz-force-sdk/define';
import { IconButton } from 'enjaz-force-ui/components/input';
import { IconPlus, IconSearch } from 'enjaz-force-ui/icon';
import 'enjaz-force-ui/style.css';
import { ThemeProvider } from 'enjaz-force-ui/theme';

const IconButtonElevatedExample = () => {
  const [activations, setActivations] = useState(0);
  const handleClick = () => setActivations((count) => count + 1);

  return (
    <ThemeProvider colorScheme="light">
      <IconButton
        elevated
        size="sm"
        aria-label="Add widget"
        onClick={handleClick}
      >
        <IconPlus />
      </IconButton>
      <IconButton
        elevated
        size="sm"
        aria-label="Disabled widget action"
        disabled
        onClick={handleClick}
      >
        <IconPlus />
      </IconButton>
      <IconButton
        elevated
        size="sm"
        aria-label="Saving widget"
        loading
        onClick={handleClick}
      >
        <IconPlus />
      </IconButton>
      <IconButton
        aria-label="Browse widgets"
        href="https://enjaz-force.com"
        target="_blank"
        rel="noreferrer"
        size="md"
      >
        <IconSearch />
      </IconButton>
      <IconButton aria-label="Elevated action" elevated>
        <IconSearch />
      </IconButton>
      <output aria-label="Widget activations">{activations}</output>
    </ThemeProvider>
  );
};

export default defineFrontComponent({
  universalIdentifier: 'b0f2a49f-a4a9-4f80-8d2d-5fb1d3223607',
  name: 'enjaz-force-ui-icon-button-elevated',
  description:
    'Elevated icon button appearance and interactions in the sandbox',
  component: IconButtonElevatedExample,
});
