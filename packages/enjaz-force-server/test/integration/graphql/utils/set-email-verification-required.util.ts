import { updateConfigVariable } from 'test/integration/enjaz-force-config/utils/update-config-variable.util';

export const setEmailVerificationRequired = (value: boolean) =>
  updateConfigVariable({
    input: { key: 'IS_EMAIL_VERIFICATION_REQUIRED', value },
  });
