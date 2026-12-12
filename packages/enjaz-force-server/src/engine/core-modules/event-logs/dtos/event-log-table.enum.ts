import { registerEnumType } from '@nestjs/graphql';

import { EventLogTable } from 'enjaz-force-shared/types';

export const registerEventLogTableEnum = () => {
  registerEnumType(EventLogTable, {
    name: 'EventLogTable',
  });
};
