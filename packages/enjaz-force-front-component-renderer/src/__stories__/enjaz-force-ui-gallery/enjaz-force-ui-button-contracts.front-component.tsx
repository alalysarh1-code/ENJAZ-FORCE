import { ButtonContractsExample } from '@/__stories__/enjaz-force-ui-gallery/button-contracts-example';
import { defineFrontComponent } from 'enjaz-force-sdk/define';
import 'enjaz-force-ui/style.css';
import { ThemeProvider } from 'enjaz-force-ui/theme';

const ButtonContracts = () => (
  <ThemeProvider colorScheme="light">
    <ButtonContractsExample />
  </ThemeProvider>
);

export default defineFrontComponent({
  universalIdentifier: '1c8d8d4a-a5d5-49f9-806b-69d5ad573ba7',
  name: 'enjaz-force-ui-button-contracts',
  description:
    'Button native rendering and appearance contracts in the sandbox',
  component: ButtonContracts,
});
