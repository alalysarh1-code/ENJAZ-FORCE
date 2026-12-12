import { ENJAZ_FORCE_PUBLIC_APP_UNIVERSAL_IDENTIFIERS } from 'enjaz-force-shared/application';

export const MARKETPLACE_FEATURED_APPLICATIONS: {
  universalIdentifier: string;
  sourcePackage: string;
  position?: number;
}[] = [
  {
    universalIdentifier: ENJAZ_FORCE_PUBLIC_APP_UNIVERSAL_IDENTIFIERS.CALL_RECORDER,
    sourcePackage: '@enjaz-force/call-recorder',
    position: 1,
  },
  {
    universalIdentifier:
      ENJAZ_FORCE_PUBLIC_APP_UNIVERSAL_IDENTIFIERS.PEOPLE_DATA_LABS,
    sourcePackage: '@enjaz-force/people-data-labs',
    position: 2,
  },
  {
    universalIdentifier: ENJAZ_FORCE_PUBLIC_APP_UNIVERSAL_IDENTIFIERS.LAST_CONTACT,
    sourcePackage: '@enjaz-force/last-contact',
    position: 3,
  },
  {
    universalIdentifier: ENJAZ_FORCE_PUBLIC_APP_UNIVERSAL_IDENTIFIERS.EXA,
    sourcePackage: '@enjaz-force/exa',
    position: 4,
  },
  {
    universalIdentifier: ENJAZ_FORCE_PUBLIC_APP_UNIVERSAL_IDENTIFIERS.SLACK,
    sourcePackage: '@enjaz-force/slack',
    position: 5,
  },
  {
    universalIdentifier: ENJAZ_FORCE_PUBLIC_APP_UNIVERSAL_IDENTIFIERS.TEAMS,
    sourcePackage: '@enjaz-force/teams',
    position: 6,
  },
  {
    universalIdentifier: ENJAZ_FORCE_PUBLIC_APP_UNIVERSAL_IDENTIFIERS.FATHOM,
    sourcePackage: '@enjaz-force/fathom',
    position: 7,
  },
];
