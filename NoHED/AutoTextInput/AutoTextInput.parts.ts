import styled from 'styled-components';
import { UlTheme } from './AutoTextInput.types';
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

export const StyledDropDown = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  order: 2;
`;

export const StyledInput = styled.input`
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-default);
  color: var(--color--text-primary);
  background-color: var(--color--field);
  border: 0.0625em solid var(--color--border-02);
  border-radius: 0.25em;
  display: block;
  padding: 0.75em 0.8125em;
  margin: 0;
  transition: box-shadow 0.15s ease-in-out;
  order: 3;
  &:active,
  &:focus,
  &:focus-visible {
    background-color: var(--color--field);
    border-color: transparent;
    outline: 0;
    box-shadow: 0 0 0 0.125em var(--color--interactive-focus);
    font-weight: var(--typeweight--bold);
  }

  &[disabled] {
    border-color: var(--color--interactive-disabled-02);
    background-color: var(--color--interactive-disabled-01);
    pointer-events: none;
  }
`;

export const StyledUl = styled.ul<UlTheme>`
  position: absolute;
  width: 100%;
  top: calc(100% + 6px);
  z-index: 10;
  list-style-type: none;
  background-color: var(--color--field);
  border: 1px solid var(--color--border-02);
  display: block;
  order: 4;
  box-sizing: border-box;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.25);
  border-radius: 4px;
  max-height: 450px;
  overflow: hidden;
  overflow-y: scroll;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
`;

export const StyledLi = styled.li`
  padding: 12px;
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-default);
  font-weight: var(--typeweight--default);
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  color: var(--color--text-primary);
  border-radius: 4px;
  &:hover {
    background: #e8eefa;
    cursor: pointer;
  }
`;

export const HelpBlock = styled.p`
  font-size: var(--typesize-minor);
  font-weight: var(--typeweight--default);
  line-height: var(--leading--1-5);
  display: inline-flex;
  align-items: center;
  margin: 0.3125rem 0 0 0;
  order: 5;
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
