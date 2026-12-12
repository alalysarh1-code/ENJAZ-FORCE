import {
  convertEmailBodyInputToEmailDocument,
  type EmailBodyInput,
} from 'enjaz-force-shared/utils';

export const serializeEmailBody = (body: EmailBodyInput): string =>
  JSON.stringify(convertEmailBodyInputToEmailDocument(body));
