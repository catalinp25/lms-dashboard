import styled, { css } from 'styled-components';
import { Props } from './RadioGroup.types';

export const StyledRadioGroup = styled.fieldset<Props>`
  ${({ variant }) => css`
    display: flex;
    flex-direction: ${variant === 'horizontal' ? 'row' : 'column'};
    column-gap: var(--spacing-15);
    row-gap: var(--spacing-15);
  `}
`;
