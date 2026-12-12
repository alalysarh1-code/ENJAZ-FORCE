import { type SharedDependenciesBuildContext } from 'enjaz-force-shared/front-component-build';

export type FrontComponentSharedDependencies =
  SharedDependenciesBuildContext & {
    source: string;
    typeReferences: string;
    checksum: string;
  };
