import styled from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

export const Label = styled.label`
  display: flex;
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-default);
  font-weight: var(--typeweight--default);
  line-height: var(--leading--1-5);
  color: var(--color--text-primary);
  align-items: center;
  max-width: fit-content;
  position: relative;
  z-index: 1;
  margin-bottom: 0;
`;

export const Input = styled.input`
  appearance: none;
  width: 1.125em;
  height: 1.125em;
  aspect-ratio: 1;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--color--field);
  border: 0.125em solid var(--color--border-02);
  margin: 0 0.625rem 0 0;
  position: relative;
  transition: background-color 0.125s ease-in-out, border 0.125s ease-in-out;
  border-radius: 0.125em;

  &::before {
    content: '';
    display: block;
    width: 2.25em;
    height: 2.25em;
    border-radius: 50%;
    background-color: var(--color--ui-01);
    flex: none;
    margin: auto;
    position: absolute;
    z-index: -1;
    transform: scale(0);
    opacity: 0;
    transition: all 0.25s ease-in-out;
  }

  &:focus,
  &:focus-visible {
    outline: 0;
    border: 0.125em solid var(--color--interactive-focus);
  }

  &[required][aria-checked='false'][aria-invalid='false'] {
    border-color: var(--color--alert-error);
  }

  &::after {
    display: inline-block;
    line-height: inherit;
    content: '';
    flex: none;
    mask-size: 100%;
    mask-repeat: no-repeat;
    mask-position: center;
    aspect-ratio: 1;
    mask-image: url(${theme.chunks.getStaticPath('/images/sprite-controls.svg#icon-check')});
    width: 0.875em;
    background: var(--color--field);
    margin: auto;
    position: absolute;
  }

  &:checked {
    border: 0.125em solid var(--color--interactive-primary);

    &::after {
      transform: scale(1);
      opacity: 1;
    }
  }

  &[disabled] {
    border-color: var(--color--interactive-disabled-02);
    background-color: var(--color--interactive-disabled-01);
    pointer-events: none;

    &:checked {
      &::after {
        background: var(--color--interactive-disabled-02);
      }
    }
  }

  &:checked:not([disabled]) {
    background: var(--color--interactive-primary);
  }

  &:hover:not([disabled]) {
    &::before {
      transform-origin: center;
      transform: scale(1);
      opacity: 1;
    }
  }
`;
