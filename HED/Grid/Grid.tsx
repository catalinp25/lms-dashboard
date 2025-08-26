import styled, { css } from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';
import { Props } from './Grid.types';

export const Grid = styled.div<Props>`
  ${({ gutterless, fullWidth }) => css`
    display: grid;
    gap: ${gutterless ? '0' : '30px'};
    max-width: ${fullWidth ? '100%' : '1440px'};
    margin: 0 auto;
    justify-content: center;
    grid-template-columns: repeat(12, 1fr);

    @media screen and ${theme.breakpoints.mobile} {
      grid-template-columns: repeat(6, 1fr);
    }
  `}
`;
