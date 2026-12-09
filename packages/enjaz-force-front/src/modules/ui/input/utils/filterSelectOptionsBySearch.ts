import { type SelectOption } from 'enjaz-force-ui/primitives/input';
import { normalizeSearchText } from 'enjaz-force-ui/utilities';

export const filterSelectOptionsBySearch = ({
  options,
  searchFilter,
}: {
  options: SelectOption[];
  searchFilter: string;
}) => {
  const searchTerm = normalizeSearchText(searchFilter);

  return options.filter((option) =>
    normalizeSearchText(option.label).includes(searchTerm),
  );
};
