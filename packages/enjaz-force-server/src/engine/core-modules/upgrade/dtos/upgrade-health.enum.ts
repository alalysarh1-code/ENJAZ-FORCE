import { registerEnumType } from '@nestjs/graphql';

import { UpgradeHealthEnum } from 'enjaz-force-shared/types';

export { UpgradeHealthEnum };

registerEnumType(UpgradeHealthEnum, {
  name: 'UpgradeHealth',
});
