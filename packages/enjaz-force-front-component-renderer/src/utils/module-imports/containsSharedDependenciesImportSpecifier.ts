import {
  buildModuleImportContextPattern,
  FRONT_COMPONENT_SHARED_DEPENDENCIES_IMPORT_SPECIFIER,
} from 'enjaz-force-shared/application';

export const containsSharedDependenciesImportSpecifier = (
  source: string,
): boolean =>
  buildModuleImportContextPattern(
    FRONT_COMPONENT_SHARED_DEPENDENCIES_IMPORT_SPECIFIER,
  ).test(source);
