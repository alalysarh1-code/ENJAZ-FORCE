import {
  convertEmailBodyInputToEmailDocument,
  type EmailDocument,
} from 'enjaz-force-shared/utils';

export const buildEmailDocument = (text: string): EmailDocument =>
  convertEmailBodyInputToEmailDocument({ type: 'text', text });
