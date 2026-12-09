import { isDefined } from 'enjaz-force-shared/utils';

export const filterExistingFieldUniversalIdentifiers = ({
  fieldUniversalIdentifiers,
  flatFieldMetadataMaps,
}: {
  fieldUniversalIdentifiers: string[];
  flatFieldMetadataMaps: {
    byUniversalIdentifier: Partial<Record<string, object>>;
  };
}): string[] =>
  fieldUniversalIdentifiers.filter((fieldUniversalIdentifier) =>
    isDefined(
      flatFieldMetadataMaps.byUniversalIdentifier[fieldUniversalIdentifier],
    ),
  );
