import { styled } from '@linaria/react';
import { Field } from 'enjaz-force-ui/primitives/input';

const StyledFormFieldInputContainer = styled(Field.Root)`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export { StyledFormFieldInputContainer as FormFieldInputContainer };
