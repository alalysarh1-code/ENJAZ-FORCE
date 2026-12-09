import { useLingui } from '@lingui/react/macro';
import { type AskQuestionItem } from 'enjaz-force-shared/ai';
import { isDefined } from 'enjaz-force-shared/utils';
import { LightIconButton } from 'enjaz-force-ui/components/input';
import { IconInfoCircle } from 'enjaz-force-ui/icon';
import { ListItem } from 'enjaz-force-ui/primitives/navigation';
import { Tooltip } from 'enjaz-force-ui/primitives/surfaces';
import { useTheme } from 'enjaz-force-ui/theme';

import { TextWithChatReferences } from '@/ai-chat/message-content/components/TextWithChatReferences';
import { getQuestionOptionNumberIcon } from '@/ai-chat/tool-calls/utils/getQuestionOptionNumberIcon';
import { TooltipDelay } from '@/ui/layout/tooltip/constants/TooltipDelay';

type AiChatQuestionOptionItemProps = {
  option: AskQuestionItem['options'][number];
  optionIndex: number;
  isSelected: boolean;
  isMultiSelect: boolean;
  onSelect: (optionIndex: number) => void;
};

export const AiChatQuestionOptionItem = ({
  option,
  optionIndex,
  isSelected,
  isMultiSelect,
  onSelect,
}: AiChatQuestionOptionItemProps) => {
  const { t } = useLingui();
  const theme = useTheme();
  const NumberIcon = getQuestionOptionNumberIcon(optionIndex);

  return (
    <ListItem
      role="option"
      aria-selected={isSelected}
      tabIndex={0}
      selected={isSelected}
      indicator={isMultiSelect ? 'checkbox' : 'check'}
      startIcon={
        isMultiSelect ? undefined : <NumberIcon size={theme.icon.size.md} />
      }
      description={option.isRecommended ? t`Recommended` : undefined}
      actions={
        isDefined(option.description) ? (
          <Tooltip
            content={option.description}
            delay={TooltipDelay.shortDelay}
            side="left"
          >
            <span onClick={(event) => event.stopPropagation()}>
              <LightIconButton
                size="sm"
                emphasis="subtle"
                aria-label={t`Information`}
              >
                <IconInfoCircle />
              </LightIconButton>
            </span>
          </Tooltip>
        ) : undefined
      }
      actionsVisibility="always"
      onClick={() => onSelect(optionIndex)}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) {
          return;
        }

        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(optionIndex);
        }
      }}
    >
      <TextWithChatReferences text={option.label} />
    </ListItem>
  );
};
