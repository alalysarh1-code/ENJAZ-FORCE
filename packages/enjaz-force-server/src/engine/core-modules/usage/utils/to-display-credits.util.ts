import { INTERNAL_CREDITS_PER_DISPLAY_CREDIT } from 'enjaz-force-shared/constants';

export const toDisplayCredits = (internalCredits: number): number =>
  internalCredits / INTERNAL_CREDITS_PER_DISPLAY_CREDIT;
