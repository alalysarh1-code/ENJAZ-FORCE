import { billingState } from '@/client-config/states/billingState';
import { isMultiWorkspaceEnabledState } from '@/client-config/states/isMultiWorkspaceEnabledState';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';

// self-hosters can enable multi-workspace mode, but not ENJAZ FORCE's billing, so both together mean ENJAZ FORCE Cloud
export const useIsEnjazForceCloud = () => {
  const isMultiWorkspaceEnabled = useAtomStateValue(
    isMultiWorkspaceEnabledState,
  );
  const billing = useAtomStateValue(billingState);

  return isMultiWorkspaceEnabled && (billing?.isBillingEnabled ?? false);
};
