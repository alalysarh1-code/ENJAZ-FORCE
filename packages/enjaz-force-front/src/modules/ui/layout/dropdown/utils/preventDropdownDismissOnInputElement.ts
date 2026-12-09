import { type DropdownDismissEvent } from 'enjaz-force-ui/components/navigation';

export const preventDropdownDismissOnInputElement = (
  event: DropdownDismissEvent,
) => {
  if (event.target instanceof HTMLInputElement) {
    event.preventDefault();
  }
};
