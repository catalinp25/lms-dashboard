import styled from 'styled-components';

export const Label = styled.label`
  display: flex;
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-default);
  font-weight: var(--typeweight--default);
  line-height: var(--leading--1-5);
  color: var(--color--text-primary);
  align-items: flex-start;
  max-width: fit-content;
  position: relative;
  z-index: 1;
  margin-bottom: 0;
`;

export const Input = styled.input`
  appearance: none;
  width: 18px;
  height: 18px;
  aspect-ratio: 1;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--color--field);
  border: 0.125em solid var(--color--border-02);
  position: relative;
  transition: background-color 0.125s ease-in-out, border 0.125s ease-in-out;
  border-radius: 50%;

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
    border-radius: 50%;
    background: var(--color--interactive-primary);
    content: '';
    width: calc(100% - 0.25rem);
    height: calc(100% - 0.25rem);
    aspect-ratio: 1;
    margin: auto;
    transform: scale(0);
    opacity: 0;
    transition: all 0.125s ease-in-out;
  }

  &:checked {
    background-color: var(--color--field);
    background-image: none;
    border: 0.125em solid var(--color--interactive-primary-midpoint);

    &::after {
      transform: scale(1);
      opacity: 1;
    }
  }

  &[disabled] {
    border-color: var(--color--interactive-disabled-02);
    background-color: var(--color--interactive-disabled-01);
    border: 0.125em solid var(--color--interactive-disabled-02);
    pointer-events: none;

    &:checked {
      &::after {
        background: var(--color--interactive-disabled-02);
      }
    }
  }

  &:hover:not([disabled]) {
    &::before {
      transform-origin: center;
      transform: scale(1);
      opacity: 1;
    }
  }
`;
