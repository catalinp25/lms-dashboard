import styled, { css } from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

type PropsTheme = {
  inverse: boolean;
};

type Props = {
  visible: boolean;
};

export const StyledAccordion = styled.div<PropsTheme>`
  ${({ inverse }) => css`
    background-color: ${inverse ? 'var(--color--ui-04)' : 'var(--color--ui-02);'};
    box-shadow: var(--shadow);
    border-radius: var(--corners-semiround-sm);
    transition: box-shadow 0.125s ease-in-out;

    &:hover {
      box-shadow: var(--shadow-blur);
    }
  `}
`;

export const HeaderPanel = styled.p`
  padding: 0;
  margin: 0;
`;

export const HeaderLink = styled.a`
  border: 2px solid transparent;
  position: relative;
  display: flex;
  align-items: center;
  text-decoration: none;

  &:focus,
  &:focus-visible {
    border: 2px solid var(--color--interactive-focus);
    border-radius: 4px;
    outline: 0;
  }

  @media all and (max-width: 768px) {
    padding: 15px 9px 10px 20px;
  }

  @media all and (min-width: 769px) {
    padding: 24px;
    font-size: var(--typesize-h5);
  }

  & span {
    font-family: var(--typefamily-primary);
    font-weight: var(--typeweight--default);
    color: var(--color--text-primary);
    line-height: var(--leading--1-2);
    display: inline-block;
  }
`;

export const HeaderText = styled.span<PropsTheme>`
  ${({ inverse }) => css`
    color: ${inverse ? 'var(--color--interactive-secondary-inverse)' : 'inherit'} !important;

    &:first-of-type {
      @media (min-width: 769px) {
        width: calc(100% - 20px);
      }

      @media (max-width: 768px) {
        width: auto;
        flex: 1 1 calc(100% - 20px);
      }
    }

    &[aria-expanded='true'] {
      font-weight: var(--typeweight--bold);
    }
  `}
`;

export const HeaderIcon = styled.span<Props & PropsTheme>`
  ${({ inverse, visible }) => css`
    &:before {
      display: inline-block;
      line-height: inherit;
      content: '';
      flex: none;
      -webkit-mask-size: 100%;
      mask-size: 100%;
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;
      -webkit-mask-position: center;
      mask-position: center;
      width: 18px;
      height: 18px;
      mask-image: url(${theme.chunks.getStaticPath('/images/sprite-controls.svg#icon-expand-md')});
      color: ${theme.breakpoints.mobile};
      background-color: ${inverse ? 'var(--color--icon-primary-inverse)' : 'var(--color--icon-link)'};
      transition: transform 300ms ease-in-out;
      transform: ${visible ? 'rotate(-180deg)' : 'rotate(0deg)'};
    }
  `}
`;

export const ContentWrapper = styled.div<Props & PropsTheme>`
  ${({ inverse, visible }) => css`
    display: ${visible ? 'block' : 'none'};
    color: ${inverse ? 'var(--color--icon-primary-inverse)' : 'inherit'};
    margin-top: 0;

    @media all and (max-width: 768px) {
      padding: 0 32px 15px 20px;
    }

    @media all and (min-width: 769px) {
      padding: 0 50px 24px 24px;
    }
  `}
`;

export const TextWrapper = styled.div`
  &:first-child {
    @media all and (min-width: 768px) {
      margin-top: 0;
      margin-bottom: 0;
    }
  }
`;

export const Paragraph = styled.p`
  margin-bottom: 0;
`;
