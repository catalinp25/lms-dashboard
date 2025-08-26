import styled from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

export const StyledSignInButton = styled.div`
  display: flex;
  align-items: center;

  @media screen and ${theme.breakpoints.mobile} {
    order: 4;
  }
`;
