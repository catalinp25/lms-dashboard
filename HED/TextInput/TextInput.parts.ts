import styled, { css, FlattenSimpleInterpolation } from 'styled-components';
import { IconProps } from './TextInput.types';
import type { IconType } from '@pmc-react-shared/components/HED/Icon';
import { getFileName } from '@pmc-react-shared/components/HED/Icon/Icon.utils';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

const getIconStyle = (iconType: IconType): FlattenSimpleInterpolation => {
  const iconByType =
    iconType === 'next'
      ? `url(${theme.chunks.getStaticPath('/images/sprite-navigation.svg#icon-previous-sm')})`
      : `url(${theme.chunks.getStaticPath(`/images/sprite-${getFileName(iconType)}.svg#icon-${iconType}-sm`)})`;

  return css`
    &::after {
      display: inline-block;
      line-height: inherit;
      content: '';
      flex: none;
      mask-size: 100%;
      mask-repeat: no-repeat;
      mask-position: center;
      background: currentColor;
      width: 16px;
      height: 16px;
      mask-image: ${iconByType};
      margin-left: 0.625em;
    }
  `;
};

export const Label = styled.label`
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-minor);
  font-weight: var(--typeweight--default);
  line-height: var(--leading--1-5);
  display: block;
  order: 1;
  max-width: max-content;
  margin-bottom: 0.5rem;
`;

export const StyledInput = styled.input`
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-default);
  font-weight: var(--typeweight--default);
  color: var(--color--text-primary);
  background-color: var(--color--field);
  border: 0.0625em solid var(--color--border-02);
  border-radius: 0.25em;
  display: block;
  height: 48px;
  padding: 0.75em 0.8125em;
  margin: 0;
  transition: box-shadow 0.15s ease-in-out;
  order: 2;
  &:active,
  &:focus,
  &:focus-visible {
    background-color: var(--color--field);
    border-color: transparent;
    outline: 0;
    box-shadow: 0 0 0 0.125em var(--color--interactive-focus);
  }

  &[disabled] {
    border-color: var(--color--interactive-disabled-02);
    background-color: var(--color--interactive-disabled-01);
    pointer-events: none;
  }
`;

export const HelpBlock = styled.p<IconProps>`
  ${({ iconType }): FlattenSimpleInterpolation => css`
    font-size: var(--typesize-minor);
    font-weight: var(--typeweight--default);
    line-height: var(--leading--1-5);
    display: inline-flex;
    align-items: center;
    margin: 0.3125rem 0 0 0;
    order: 3;
    ${getIconStyle(iconType)}
  `}
`;

export const StyledTextInput = styled.div`
  display: flex;
  flex-direction: column;
`;

export const PrimaryStyledTextInput = styled(StyledTextInput)`
  ${Label} {
    color: var(--color--text-primary);
  }
  ${StyledInput} {
    &[disabled] {
      background-color: var(--color--interactive-disabled-01);
    }
  }
  ${HelpBlock} {
    color: var(--color--text-secondary);
  }
`;

export const PrimaryInverseStyledTextInput = styled(StyledTextInput)`
  ${Label} {
    color: var(--color--text-primary-inverse);
  }
  ${StyledTextInput} {
    &[disabled] {
      background-color: var(--color--interactive-disabled-02);
    }
  }
  ${HelpBlock} {
    color: var(--color--text-secondary-inverse);
  }
`;
