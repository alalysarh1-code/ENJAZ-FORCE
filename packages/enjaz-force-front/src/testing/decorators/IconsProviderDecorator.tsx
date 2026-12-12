import { type Decorator } from '@storybook/react-vite';
import { IconsProvider } from 'enjaz-force-ui/icon/provider';

export const IconsProviderDecorator: Decorator = (Story) => {
  return (
    <IconsProvider>
      <Story />
    </IconsProvider>
  );
};
