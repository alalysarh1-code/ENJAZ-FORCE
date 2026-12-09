import { type getCreditAvailability } from 'enjaz-force-sdk/billing';

// enjaz-force-sdk/billing does not export its verdict types.
export type CreditUnavailableReason = Extract<
  Awaited<ReturnType<typeof getCreditAvailability>>,
  { hasAvailableCredits: false }
>['reason'];
