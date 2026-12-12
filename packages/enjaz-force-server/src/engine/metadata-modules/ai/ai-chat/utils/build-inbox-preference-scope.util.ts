import { type InboxPreferenceScope } from 'enjaz-force-shared/ai';
import { isDefined } from 'enjaz-force-shared/utils';

import { type InboxPreferenceInputDTO } from 'src/engine/metadata-modules/ai/ai-chat/dtos/inbox-preference.input';

export const buildInboxPreferenceScope = (
  preferences: InboxPreferenceInputDTO[],
): InboxPreferenceScope =>
  Object.fromEntries(
    preferences.flatMap(({ key, badge, push }) =>
      isDefined(badge) || isDefined(push)
        ? [
            [
              key,
              {
                ...(isDefined(badge) && { badge }),
                ...(isDefined(push) && { push }),
              },
            ],
          ]
        : [],
    ),
  );
