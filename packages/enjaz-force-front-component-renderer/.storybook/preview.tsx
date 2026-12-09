import { type Preview } from '@storybook/react-vite';
import { ThemeProvider } from 'enjaz-force-ui/theme';

import 'enjaz-force-ui/theme-light.css';
import 'enjaz-force-ui/theme-dark.css';

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    (Story) => {
      return (
        <ThemeProvider colorScheme="light">
          <Story />
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
