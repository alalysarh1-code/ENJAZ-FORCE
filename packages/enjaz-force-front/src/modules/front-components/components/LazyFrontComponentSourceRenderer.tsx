import { type ComponentProps } from 'react';
import { type FrontComponentSourceRenderer } from 'enjaz-force-front-component-renderer';

import { lazyWithPreload } from '~/utils/lazyWithPreload';

export const LazyFrontComponentSourceRenderer = lazyWithPreload<
  ComponentProps<typeof FrontComponentSourceRenderer>
>(() =>
  import('enjaz-force-front-component-renderer').then((module) => ({
    default: module.FrontComponentSourceRenderer,
  })),
);
