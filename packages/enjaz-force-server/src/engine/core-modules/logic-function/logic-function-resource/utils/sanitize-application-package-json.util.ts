import { isDefined } from 'enjaz-force-shared/utils';

const BUILD_TIME_SDK_PACKAGES = ['enjaz-force-sdk', 'enjaz-force-client-sdk'];

const LOCAL_DEPENDENCY_PROTOCOLS = ['workspace:', 'link:', 'portal:', 'file:'];

const DEPENDENCY_SECTIONS = ['dependencies', 'optionalDependencies'] as const;

const isInstallableDependency = ([packageName, versionRange]: [
  string,
  string,
]): boolean =>
  !BUILD_TIME_SDK_PACKAGES.includes(packageName) &&
  !LOCAL_DEPENDENCY_PROTOCOLS.some((protocol) =>
    versionRange.startsWith(protocol),
  );

// enjaz-force-sdk is build-time only and enjaz-force-client-sdk is injected at runtime,
// so neither is resolved by the layer install; lifecycle scripts are not needed
// to populate node_modules. Both are dropped from the app-supplied manifest.
export const sanitizeApplicationPackageJson = (
  packageJsonRaw: string,
): string => {
  const { scripts: _scripts, ...packageJson } = JSON.parse(packageJsonRaw) as {
    scripts?: Record<string, string>;
    dependencies?: Record<string, string>;
    optionalDependencies?: Record<string, string>;
  };

  for (const section of DEPENDENCY_SECTIONS) {
    const sectionDependencies = packageJson[section];

    if (isDefined(sectionDependencies)) {
      packageJson[section] = Object.fromEntries(
        Object.entries(sectionDependencies).filter(isInstallableDependency),
      );
    }
  }

  return `${JSON.stringify(packageJson, null, 2)}\n`;
};
