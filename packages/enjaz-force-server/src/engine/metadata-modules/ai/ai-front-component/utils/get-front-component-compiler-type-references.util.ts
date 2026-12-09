import {
  collectFrontComponentTypeReferences,
  FRONT_COMPONENT_REACT_IMPORTS,
} from 'enjaz-force-shared/front-component-build';

let typeReferences: Record<string, string> | undefined;

export const getFrontComponentCompilerTypeReferences = () => {
  typeReferences ??= collectFrontComponentTypeReferences({
    directory: __dirname,
    dependencies: [
      ...FRONT_COMPONENT_REACT_IMPORTS,
      'enjaz-force-shared/types',
      'enjaz-force-shared/utils',
      'enjaz-force-shared/translations',
      'enjaz-force-shared/application',
    ],
    shouldIncludeLibraries: true,
  });
  return typeReferences;
};
