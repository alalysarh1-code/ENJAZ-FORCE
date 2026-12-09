import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { getDocumentationImportDiagnostics } from '../../../../enjaz-force-ui/docs/getDocumentationImportDiagnostics';

const allowedModules = new Set([
  'enjaz-force-ui',
  'enjaz-force-ui/primitives/input',
  'enjaz-force-ui/style.css',
  'react',
]);

const checkImports = (content: string) =>
  getDocumentationImportDiagnostics({
    source: ts.createSourceFile(
      'example.tsx',
      content,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    ),
    allowedModules,
  });

describe('documentation imports', () => {
  it('allows public entry points, exported CSS, and peer dependencies', () => {
    expect(
      checkImports(`
      import { Input } from 'enjaz-force-ui/primitives/input';
      import 'enjaz-force-ui/style.css';
      export { Text } from 'enjaz-force-ui';
      import { useState } from 'react';
    `),
    ).toEqual([]);
  });

  it.each([
    "import { Internal } from 'enjaz-force-ui/internal';",
    "import 'enjaz-force-ui/private.css';",
    "export { Internal } from 'enjaz-force-ui/internal';",
    "const component = import('enjaz-force-ui/internal');",
    "type Internal = import('enjaz-force-ui/internal').Internal;",
    "const component = require('enjaz-force-ui/internal');",
  ])('rejects an unpublished subpath in %s', (content) => {
    const diagnostics = checkImports(content);

    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0].category).toBe(ts.DiagnosticCategory.Error);
    expect(diagnostics[0].messageText).toContain(
      'is not exported by enjaz-force-ui/package.json',
    );
  });

  it.each([
    "import { Checkbox } from '@ui/primitives/input/Checkbox/Checkbox';",
    "import { Input } from '../../enjaz-force-ui/src/input';",
    "import { vi } from 'vitest';",
  ])('rejects a module outside the public surface in %s', (content) => {
    const diagnostics = checkImports(content);

    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0].messageText).toContain(
      'is not a enjaz-force-ui entry point or peer dependency',
    );
  });
});
