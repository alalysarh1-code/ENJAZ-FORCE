import { registerEnumType } from '@nestjs/graphql';
import { FieldDisplayMode } from 'enjaz-force-shared/types';

export { FieldDisplayMode };

registerEnumType(FieldDisplayMode, {
  name: 'FieldDisplayMode',
  description: 'Display mode for field configuration widgets',
});
