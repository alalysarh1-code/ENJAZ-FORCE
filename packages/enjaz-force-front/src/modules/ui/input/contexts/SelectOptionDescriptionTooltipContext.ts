import { createContext } from 'react';
import { type Tooltip } from 'enjaz-force-ui/primitives/surfaces';

type SelectOptionDescriptionTooltipHandle = ReturnType<
  typeof Tooltip.createHandle<string>
>;

export const SelectOptionDescriptionTooltipContext = createContext<
  SelectOptionDescriptionTooltipHandle | undefined
>(undefined);
