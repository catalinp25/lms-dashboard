import styled from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

type Theme = {
  isInverted: boolean;
};

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  height: 100%;
`;

export const LabelFor = styled.label<Theme>`
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-minor);
  font-weight: var(--typeweight--default);
  line-height: var(--leading--1-5);
  color: ${props => (props.isInverted ? 'var(--color--text-primary-inverse)' : 'var(--color--text-primary)')};
  display: block;
  max-width: max-content;
  margin-bottom: 0.5rem;
  order: 1;

  &.visibility-hidden {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }
`;

export const Select = styled.select`
  appearance: none;
  order: 2;

  font-family: var(--typefamily-primary);
  font-size: var(--typesize-default);
  font-weight: var(--typeweight--default);
  color: var(--color--text-primary);
  background-color: var(--color--field);
  border: 0.0625em solid var(--color--border-02);
  border-radius: 0.25em;
  display: block;
  height: 3em;
  width: 100%;
  padding: 0.75em 0.8125em;
  margin: 0;
  transition: box-shadow 0.15s ease-in-out;

  &:active,
  &:focus {
    background-color: var(--color--field);
    border-color: transparent;
    outline: 0;
    box-shadow: 0 0 0 0.125em var(--color--interactive-focus);
  }

  &.error {
    border-color: transparent;
    box-shadow: 0 0 0 0.125em var(--color--alert-error);
  }

  &[disabled] {
    border-color: var(--color--interactive-disabled-02);
    background-color: var(--color--interactive-disabled-01);
    pointer-events: none;
  }

  &[multiple] {
    padding: 0;
    height: 8.75rem;
    overflow-y: auto;

    & option {
      padding: 0.75rem;
    }
  }

  :not([multiple]) {
    background-image: url(${theme.chunks.getStaticPath('/images/sprite-controls.svg#icon-expand-md')});
    background-repeat: no-repeat;
    background-size: 1.125rem 1.125rem;
    background-attachment: scroll;
    background-position: calc(100% - 0.8125rem) calc(100% - 0.9375rem);
    padding-right: 2.5625rem;
  }
`;

export const ErrorMessage = styled.span<Theme>`
  font-size: var(--typesize-minor);
  font-weight: var(--typeweight--default);
  line-height: var(--leading--1-5);
  display: inline-flex;
  align-items: center;
  margin: 0.3125rem 0 0 0;
  color: ${props => (props.isInverted ? 'var(--color--alert-error-inverse)' : 'var(--color--alert-error)')};
  order: 4;
`;

type HelpProps = {
  helpIcon: boolean;
};

export const HelpMessage = styled.p<HelpProps & Theme>`
  font-size: var(--typesize-minor);
  font-weight: var(--typeweight--default);
  line-height: var(--leading--1-5);
  display: inline-flex;
  align-items: center;
  margin: 0.3125rem 0 0 0;
  color: ${props => (props.isInverted ? 'var(--color--text-primary-inverse)' : 'var(--color--text-secondary)')};
  order: 3;

  &::after {
    display: ${props => (props.helpIcon ? 'inline-block' : 'none')};
    line-height: inherit;
    content: '';
    flex: none;
    mask-size: 100%;
    mask-repeat: no-repeat;
    mask-position: center;
    background: currentColor;
    width: 16px;
    height: 16px;
    mask-image: url(${theme.chunks.getStaticPath('/images/sprite-support.svg#icon-information-sm')});
    margin-left: 0.625em;
  }
`;
