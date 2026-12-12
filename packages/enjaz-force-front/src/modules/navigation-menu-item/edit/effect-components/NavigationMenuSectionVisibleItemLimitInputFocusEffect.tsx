import { type RefObject, useEffect } from 'react';
import { useDropdownPage } from 'enjaz-force-ui/components/navigation';

type NavigationMenuSectionVisibleItemLimitInputFocusEffectProps = {
  inputRef: RefObject<HTMLInputElement | null>;
};

export const NavigationMenuSectionVisibleItemLimitInputFocusEffect = ({
  inputRef,
}: NavigationMenuSectionVisibleItemLimitInputFocusEffectProps) => {
  const { isActive } = useDropdownPage();

  useEffect(() => {
    if (!isActive) {
      return;
    }

    inputRef.current?.focus();
    inputRef.current?.select();
  }, [inputRef, isActive]);

  return null;
};
