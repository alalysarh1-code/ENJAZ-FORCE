import { randomBytes } from 'crypto';

import { base64UrlEncode } from 'enjaz-force-shared/utils';

export const generatePkceVerifier = (): string =>
  base64UrlEncode(randomBytes(32));
