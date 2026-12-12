import type * as esbuild from 'esbuild';

import { isNonEmptyArray, isPlainObject } from 'enjaz-force-shared/utils';

import { createRequire } from 'node:module';
import { join } from 'node:path';

export const isDefineFactoryExportName = (name: string): boolean =>
  /^define[A-Z]/.test(name) || name === 'createValidationResult';

const isPrimitive = (value: unknown): boolean =>
  typeof value === 'string' ||
  typeof value === 'number' ||
  typeof value === 'boolean';

export const isPlainDataExport = (value: unknown): boolean =>
  isPrimitive(value) ||
  (isPlainObject(value) && Object.values(value).every(isPrimitive));

const serializePlainDataExport = (value: unknown): string => {
  const json = JSON.stringify(value);

  if (!isPlainObject(value)) {
    return json;
  }

  const nonEnumerablePrimitiveNames = Object.getOwnPropertyNames(value).filter(
    (name) =>
      !Object.prototype.propertyIsEnumerable.call(value, name) &&
      isPrimitive(value[name]),
  );

  if (!isNonEmptyArray(nonEnumerablePrimitiveNames)) {
    return json;
  }

  const nonEnumerableDescriptors = Object.fromEntries(
    nonEnumerablePrimitiveNames.map((name) => [name, { value: value[name] }]),
  );

  return `/* @__PURE__ */ Object.defineProperties(${json}, ${JSON.stringify(nonEnumerableDescriptors)})`;
};

const partitionDefineExports = (
  mod: Record<string, unknown>,
): {
  factories: readonly string[];
  plainData: readonly string[];
  any: readonly string[];
} => {
  const factories: string[] = [];
  const plainData: string[] = [];
  const any: string[] = [];

  for (const name of Object.keys(mod).sort()) {
    if (isDefineFactoryExportName(name)) {
      factories.push(name);
    } else if (isPlainDataExport(mod[name])) {
      plainData.push(name);
    } else {
      any.push(name);
    }
  }

  return { factories, plainData, any };
};

const VIRTUAL_NAMESPACE = 'enjaz-force-sdk-define-stub';
const STUB_RESOLVED_PATH = '__enjaz-force-sdk-define-stub__';

const STUB_PRELUDE = `
// Auto-generated stub for enjaz-force-sdk/define injected by the ENJAZ FORCE CLI.
// Real implementations would pull in zod, enjaz-force-shared and ~1MB of code; at
// runtime only \`default.config.handler\` is consumed, so tiny no-ops suffice.
const __defineFactoryStub = (config) => ({
  success: true,
  config,
  errors: [],
});

const __anyHandler = {
  get(_target, prop) {
    if (prop === '__esModule') return true;
    if (prop === Symbol.toPrimitive) return () => '';
    if (typeof prop === 'symbol') return undefined;
    return new Proxy(() => undefined, __anyHandler);
  },
  apply() {
    return new Proxy(() => undefined, __anyHandler);
  },
};
const __anyStub = new Proxy(() => undefined, __anyHandler);
`;

export const buildStubModuleSource = (
  enjazForceSdkDefine: Record<string, unknown>,
): string => {
  const stubbedExports = partitionDefineExports(enjazForceSdkDefine);
  const exportLines: string[] = [];

  for (const name of stubbedExports.factories) {
    exportLines.push(`export const ${name} = __defineFactoryStub;`);
  }
  for (const name of stubbedExports.plainData) {
    exportLines.push(
      `export const ${name} = ${serializePlainDataExport(enjazForceSdkDefine[name])};`,
    );
  }
  for (const name of stubbedExports.any) {
    exportLines.push(`export const ${name} = __anyStub;`);
  }

  return `${STUB_PRELUDE}\n${exportLines.join('\n')}\n`;
};

export const createStubEnjazForceSdkDefinePlugin = (
  appPath: string,
): esbuild.Plugin => ({
  name: 'enjaz-force-sdk-define-stub',
  setup(build) {
    build.onResolve({ filter: /^enjaz-force-sdk\/define$/ }, () => ({
      path: STUB_RESOLVED_PATH,
      namespace: VIRTUAL_NAMESPACE,
    }));

    build.onLoad({ filter: /.*/, namespace: VIRTUAL_NAMESPACE }, () => ({
      contents: buildStubModuleSource(
        createRequire(join(appPath, 'package.json'))('enjaz-force-sdk/define'),
      ),
      loader: 'js',
    }));
  },
});
