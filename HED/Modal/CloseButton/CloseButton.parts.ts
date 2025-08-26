import styled from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

export const CloseBtnStyled = styled.button`
  cursor: pointer;
  position: absolute;
  padding: 0;
  background-color: transparent;
  border: 0;
  height: 35px;
  width: 35px;
  border-radius: unset;
  transition: none;
  top: 5px;
  right: 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  &::after {
    display: inline-block;
    line-height: inherit;
    content: '';
    flex: none;
    mask-size: 100%;
    mask-repeat: no-repeat;
    mask-position: center;
    background: currentColor;
    width: 24px;
    height: 24px;
    mask-image: url(${theme.chunks.getStaticPath('/images/sprite-navigation.svg#icon-close-lg')});
    transform: none;
    top: unset;
    left: unset;
    border-radius: 0;
  }

  &::before {
    border-radius: 50%;
    width: inherit;
    height: inherit;
    background-color: var(--color--ui-01);
    display: block;
    content: '';
    flex: 0 0 auto;
    position: absolute;
    top: auto;
    right: auto;
    bottom: auto;
    left: auto;
    transform: scale(0);
    transition: transform 0.125s ease-in-out;
  }

  &:hover::before,
  &:focus::before {
    transform: scale(1);
  }
`;

export const SpanScreenreader = styled.span`
  clip: rect(1px, 1px, 1px, 1px);
  clip-path: polygon(0 0, 0 0, 0 0, 0 0);
  position: absolute;
  white-space: nowrap;
  height: 1px;
  width: 1px;
  overflow: hidden;
  border: 0;
  padding: 0;
  margin: 0;
  max-height: 0;
`;
