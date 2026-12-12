import { RuleTester } from 'oxlint/plugins-dev';

import { rule, RULE_NAME } from './enforce-module-boundaries';

const depConstraints = [
  {
    sourceTag: 'scope:frontend',
    onlyDependOnLibsWithTags: ['scope:shared', 'scope:frontend'],
  },
  {
    sourceTag: 'scope:backend',
    onlyDependOnLibsWithTags: ['scope:shared', 'scope:backend'],
  },
  {
    sourceTag: 'scope:shared',
    onlyDependOnLibsWithTags: ['scope:shared'],
  },
];

const ruleTester = new RuleTester();

ruleTester.run(RULE_NAME, rule, {
  valid: [
    {
      code: "import { isDefined } from 'enjaz-force-shared';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-front/src/utils.ts',
    },
    {
      code: "import { Button } from 'enjaz-force-ui';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-front/src/components.tsx',
    },
    {
      code: "import { isDefined } from 'enjaz-force-shared';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-server/src/utils.ts',
    },
    {
      code: "import { helper } from './local';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-front/src/utils.ts',
    },
    {
      code: "import lodash from 'lodash';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-front/src/utils.ts',
    },
    {
      code: "import { isDefined } from 'enjaz-force-shared';",
      options: [{ depConstraints: [] }],
      filename: '/project/packages/enjaz-force-front/src/utils.ts',
    },
  ],
  invalid: [
    {
      code: "import { ServerService } from 'enjaz-force-server';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-front/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { Component } from 'enjaz-force-front';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-server/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { Component } from 'enjaz-force-front';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-shared/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { ServerThing } from 'enjaz-force-server';",
      options: [{ depConstraints }],
      filename: '/project/packages/enjaz-force-shared/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
  ],
});
