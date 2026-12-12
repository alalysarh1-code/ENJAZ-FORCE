import { type ComponentProps } from 'react';
import 'enjaz-force-ui/style.css';
import { ThemeProvider } from 'enjaz-force-ui/theme';

import { FrontComponentCard } from '@/__stories__/shared/front-components/front-component-card';

type EnjazForceUiGalleryCardProps = ComponentProps<typeof FrontComponentCard>;

export const EnjazForceUiGalleryCard = ({
  title,
  children,
}: EnjazForceUiGalleryCardProps) => (
  <ThemeProvider colorScheme="light">
    <FrontComponentCard title={title}>{children}</FrontComponentCard>
  </ThemeProvider>
);
