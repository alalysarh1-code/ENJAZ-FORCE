import { type RequestFormField } from 'enjaz-force-shared/ai';
import { ApprovalCard } from 'enjaz-force-ui/components/feedback';

import { AiChatFormFields } from '@/ai-chat/tool-calls/components/AiChatFormFields';

type AiChatFormSubmittedDetailsProps = {
  fields: RequestFormField[];
  values: Record<string, unknown>;
};

export const AiChatFormSubmittedDetails = ({
  fields,
  values,
}: AiChatFormSubmittedDetailsProps) => (
  <ApprovalCard contentVariant="plain">
    <AiChatFormFields fields={fields} values={values} readonly />
  </ApprovalCard>
);
