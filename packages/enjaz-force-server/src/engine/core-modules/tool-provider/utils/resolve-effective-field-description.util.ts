import { type APP_LOCALES } from 'enjaz-force-shared/translations';

import { type FlatFieldMetadata } from 'src/engine/metadata-modules/flat-field-metadata/types/flat-field-metadata.type';
import { belongsToEnjazForceStandardApp } from 'src/engine/metadata-modules/utils/belongs-to-enjaz-force-standard-app.util';
import { type MessageIdTranslator } from 'src/engine/metadata-modules/overrides/types/message-id-translator.type';
import { resolveEffectiveEntityProperty } from 'src/engine/metadata-modules/overrides/utils/resolve-effective-entity-property.util';

export const resolveEffectiveFieldDescription = ({
  flatFieldMetadata,
  locale,
  i18nInstance,
  workspaceCustomApplicationUniversalIdentifier,
}: {
  flatFieldMetadata: FlatFieldMetadata;
  locale: keyof typeof APP_LOCALES | undefined;
  i18nInstance: MessageIdTranslator;
  workspaceCustomApplicationUniversalIdentifier: string;
}): string =>
  resolveEffectiveEntityProperty({
    metadataName: 'fieldMetadata',
    baseValue: flatFieldMetadata.description,
    overrides: flatFieldMetadata.overrides ?? undefined,
    property: 'description',
    i18nContext: {
      locale,
      i18nInstance,
      isStandardApp: belongsToEnjazForceStandardApp(flatFieldMetadata),
      workspaceCustomApplicationUniversalIdentifier,
      ownerApplicationUniversalIdentifier:
        flatFieldMetadata.applicationUniversalIdentifier,
    },
  });
