import styled, { css } from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

type Props = {
  visible: boolean;
};

export const HiddenContent = styled.div<Props>`
  ${({ visible }) => css`
    display: ${visible ? 'block' : 'none'};
  `}
`;

export const StyledShowMore = styled.div`
  display: flex;
  justify-content: center;
  position: relative;
  margin-top: 20px;
  text-align: center;
`;

export const HorizontalLine = styled.div`
  display: flex;
  height: 1px;
  background: var(--color--border-01);
  width: 40%;
  align-self: center;

  @media screen and ${theme.breakpoints.mobile} {
    width: 30%;
  }

  @media screen and ${theme.breakpoints.tablet} {
    width: 40%;
  }

  @media screen and ${theme.breakpoints.screenXl} {
    width: 45%;
  }
`;

export const Button = styled.button`
  position: relative;
  margin: 0;
  border: 0;
  background: none;
  display: inline-flex;
  color: var(--color--text-link);
  font-family: var(--typefamily-primary);
  font-weight: var(--typeweight--bold);
  font-size: 16px;
  overflow: hidden;
  cursor: pointer;
  justify-content: center;
  min-width: 165px;
  padding: 0 var(--spacing-30);
`;

export const Text = styled.div``;

export const Icon = styled.div<{ expanded?: boolean }>`
  ${({ expanded }) => css`
    position: relative;
    top: 4px;
    margin-left: 5px;
    width: 16px;
    height: 16px;
    mask-image: url(${expanded
      ? theme.chunks.getStaticPath('/images/sprite-controls.svg#icon-collapse-md')
      : theme.chunks.getStaticPath('/images/sprite-controls.svg#icon-expand-md')});
    background-color: currentColor;
  `}
`;
