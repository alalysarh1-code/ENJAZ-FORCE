import { type APP_LOCALES } from 'enjaz-force-shared/translations';

import { type SocialSsoSignInUpActionType } from 'src/engine/core-modules/auth/types/sign-in-up.type';

export type SocialSsoState = {
  workspaceInviteHash?: string;
  workspaceId?: string;
  billingCheckoutSessionState?: string;
  action?: SocialSsoSignInUpActionType;
  locale?: keyof typeof APP_LOCALES;
  returnToPath?: string;
};
