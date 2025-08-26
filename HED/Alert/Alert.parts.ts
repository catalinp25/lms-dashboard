import styled, { css, FlattenSimpleInterpolation } from 'styled-components';
import { Props } from './Alert.types';

const ICON_COLORS = {
  error: '--color--alert-error',
  warning: '--color--alert-warning',
  success: '--color--alert-success',
  information: '--color--alert-information',
};
export const IconWrapper = styled.div<Pick<Props, 'variant' | 'inverse'>>`
  ${({ variant, inverse }): FlattenSimpleInterpolation => css`
    position: absolute;
    left: var(--spacing-15);
    color: ${inverse ? `var(${ICON_COLORS[variant]})` : `var(${ICON_COLORS[variant]}-inverse)`};
  `}
`;

export const StyledAlert = styled.div<Pick<Props, 'inverse'>>`
  ${({ inverse }): FlattenSimpleInterpolation => css`
    position: relative;
    display: flex;
    align-items: center;
    padding: var(--spacing-15) 40px;
    border-radius: var(--corners-semiround-sm);
    box-shadow: var(--shadow);
    background-color: ${inverse ? 'var(--color--ui-02)' : 'var(--color--ui-03)'};
    color: ${inverse ? 'var(--color--text-primary)' : 'var(--color--text-primary-inverse)'};
  `}
`;

export const Close = styled.div<Pick<Props, 'inverse'>>`
  cursor: pointer;
  position: absolute;
  right: var(--spacing-15);
  top: 18px;
  width: 16px;
  height: 16px;
`;
