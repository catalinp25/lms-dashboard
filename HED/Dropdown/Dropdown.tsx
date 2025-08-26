import React, { ChangeEvent, useState } from 'react';
import { Props } from './Dropdown.types';
import { LabelFor, Select, ErrorMessage, Wrapper, HelpMessage } from './Dropdown.parts';
import noop from 'lodash/noop';

export const Dropdown: React.FC<Props> = ({
  id,
  label,
  isLabelVisible = true,
  initialValue = null,
  defaultText = '',
  values,
  errorMessage = 'Error message',
  errorVisible = false,
  helpMessage = 'Help message',
  helpIcon = false,
  helpVisible = false,
  isRequired = false,
  isInverted = false,
  isDisabled = false,
  isMultiple = false,
  isInvalid = false,
  onChange = noop,
}) => {
  const [activeTabId, setActiveTabId] = useState(initialValue);

  const handleChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    const selectedOption = e.target.options[e.target.selectedIndex];
    const { id } = selectedOption;
    setActiveTabId(id);
    onChange(id);
  };

  return (
    <Wrapper>
      {label && (
        <LabelFor isInverted={isInverted} className={isLabelVisible ? '' : 'visibility-hidden'} htmlFor={id}>
          {label}
        </LabelFor>
      )}

      {errorVisible && <ErrorMessage isInverted={isInverted}>{errorMessage}</ErrorMessage>}

      <Select
        disabled={isDisabled}
        className={errorVisible ? 'error' : ''}
        aria-required={isRequired}
        aria-invalid={isInvalid}
        id={id}
        multiple={isMultiple}
        onChange={handleChange}
      >
        {defaultText && (
          <option selected disabled hidden>
            {defaultText}
          </option>
        )}
        {values.map(({ value, id }) => {
          return (
            <option key={id} id={id} aria-selected={activeTabId === id} value={value} selected={id === initialValue}>
              {value}
            </option>
          );
        })}
      </Select>

      {helpVisible && (
        <HelpMessage isInverted={isInverted} helpIcon={helpIcon}>
          {helpMessage}
        </HelpMessage>
      )}
    </Wrapper>
  );
};
