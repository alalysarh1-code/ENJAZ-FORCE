import { registerEnumType } from '@nestjs/graphql';

import { INBOX_ATTENTION_LEVEL } from 'enjaz-force-shared/ai';

registerEnumType(INBOX_ATTENTION_LEVEL, { name: 'InboxAttentionLevel' });

export { INBOX_ATTENTION_LEVEL };
