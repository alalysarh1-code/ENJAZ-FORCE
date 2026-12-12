import 'enjaz-force-ui/style.css';
import { defineFrontComponent } from 'enjaz-force-sdk/define';
import { SectionExample } from './section-example';
import { TypographyCompositionExample } from './typography-composition-example';
import { VisuallyHiddenExample } from './visually-hidden-example';
import {
  Heading,
  Text,
  Shortcut,
  formatShortcut,
} from 'enjaz-force-ui/primitives/typography';
import { ThemeProvider } from 'enjaz-force-ui/theme';

import {
  ComponentGallery,
  type GalleryEntry,
} from '../shared/front-components/component-gallery';

const TYPOGRAPHY_ENTRIES: GalleryEntry[] = [
  { name: 'Typography composition', node: <TypographyCompositionExample /> },
  {
    name: 'Shortcut',
    node: (
      <>
        <Shortcut shortcut={['Mod', 'K']} platform="mac" />
        <Shortcut shortcut={[['G'], ['P']]} sequenceJoinLabel="next" />
        <Text>
          {formatShortcut({
            shortcut: ['Mod', 'K'],
            platform: 'other',
          })}
        </Text>
      </>
    ),
  },
  {
    name: 'Heading',
    node: (
      <Heading level={1} size="xxl">
        Heading 1
      </Heading>
    ),
  },
  {
    name: 'Section',
    node: <SectionExample />,
  },
  {
    name: 'HeadingLevel',
    node: (
      <Heading level={3} size="xl">
        Heading 3
      </Heading>
    ),
  },
  {
    name: 'VisuallyHidden',
    node: <VisuallyHiddenExample />,
  },
];

const TypographyGallery = () => (
  <ThemeProvider colorScheme="light">
    <ComponentGallery
      title="enjaz-force-ui/primitives/typography + accessibility"
      entries={TYPOGRAPHY_ENTRIES}
    />
  </ThemeProvider>
);

export default defineFrontComponent({
  universalIdentifier: 'test-20ui0-0000-0000-0000-000000000104',
  name: 'enjaz-force-ui-typography-gallery',
  description:
    'Renders every enjaz-force-ui/primitives/typography and accessibility component in the sandbox',
  component: TypographyGallery,
});
