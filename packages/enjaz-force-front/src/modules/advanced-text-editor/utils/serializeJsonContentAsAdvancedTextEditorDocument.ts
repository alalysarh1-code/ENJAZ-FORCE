import { type JSONContent } from '@tiptap/core';
import { TIPTAP_DOCUMENT_SCHEMA_VERSION } from 'enjaz-force-shared/utils';

export const serializeJsonContentAsAdvancedTextEditorDocument = (
  document: JSONContent,
): string =>
  JSON.stringify({
    ...document,
    attrs: {
      ...document.attrs,
      schemaVersion: TIPTAP_DOCUMENT_SCHEMA_VERSION,
    },
  });
