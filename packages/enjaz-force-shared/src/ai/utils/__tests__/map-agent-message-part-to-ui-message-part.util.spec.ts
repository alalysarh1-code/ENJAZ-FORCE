import { mapAgentMessagePartToUIMessagePart } from '@/ai/utils/map-agent-message-part-to-ui-message-part.util';

describe('mapAgentMessagePartToUIMessagePart', () => {
  it('preserves OpenAI encrypted reasoning metadata', () => {
    const providerMetadata = {
      openai: {
        itemId: 'rs_123',
        reasoningEncryptedContent: 'encrypted-content',
      },
    };

    expect(
      mapAgentMessagePartToUIMessagePart({
        type: 'reasoning',
        reasoningContent: 'reasoning summary',
        orderIndex: 0,
        state: 'done',
        providerMetadata,
      }),
    ).toEqual({
      type: 'reasoning',
      text: 'reasoning summary',
      state: 'done',
      providerMetadata,
    });
  });

  it('keeps only ENJAZ FORCE metadata on text parts', () => {
    const enjazForceMetadata = { agentTrigger: { type: 'CRON' } };

    expect(
      mapAgentMessagePartToUIMessagePart({
        type: 'text',
        textContent: 'Started by a schedule',
        orderIndex: 0,
        providerMetadata: {
          openai: { itemId: 'msg_123' },
          enjazForce: enjazForceMetadata,
        },
      }),
    ).toEqual({
      type: 'text',
      text: 'Started by a schedule',
      providerMetadata: { enjazForce: enjazForceMetadata },
    });
  });

  it('maps reasoning stored without content to empty text', () => {
    expect(
      mapAgentMessagePartToUIMessagePart({
        type: 'reasoning',
        reasoningContent: null,
        orderIndex: 0,
        state: 'done',
      }),
    ).toMatchObject({ type: 'reasoning', text: '' });
  });
});
