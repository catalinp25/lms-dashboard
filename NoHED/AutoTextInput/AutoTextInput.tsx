import React, { useState, useRef } from 'react';
import { useOnClickOutside } from '@pmc-react-shared/hooks/useOnClickOutside';
import {
  StyledTextInput as _StyledTextInput,
  Label,
  StyledDropDown,
  StyledInput,
  HelpBlock,
  StyledUl,
  StyledLi,
} from './AutoTextInput.parts';
import type { Props, ValueType } from './AutoTextInput.types';
import { Variants } from './AutoTextInput.utils';

export const AutoTextInput: React.FC<Props> = ({
  variant,
  type,
  id,
  label,
  maxLength,
  placeHolder,
  values,
  defaultValues,
  disabled,
  className,
  helpString,
  value,
  onChange,
  onSelect,
}) => {
  const StyledTextInput = Variants[variant] as typeof _StyledTextInput;
  const [dropdownActive, setDropdownActive] = useState(false);
  const dropdownRef = useRef(null);
  const handleSelect = (v: ValueType) => {
    setDropdownActive(false);
    onSelect(v);
  };
  const handleClickOutsideDropdown = () => {
    setDropdownActive(false);
  };
  useOnClickOutside(dropdownRef, handleClickOutsideDropdown);
  return (
    <StyledTextInput>
      <Label>{label}</Label>
      <StyledDropDown ref={dropdownRef}>
        <StyledInput
          type={type}
          id={id}
          name={label}
          maxLength={maxLength}
          placeholder={placeHolder}
          disabled={disabled}
          className={className}
          value={value}
          onFocus={() => setDropdownActive(true)}
          onChange={ev => onChange(ev.target.value)}
        />
        <StyledUl active={dropdownActive}>
          {values?.length > 0 &&
            values.map(v => (
              <StyledLi key={v.id} onClick={() => handleSelect(v)}>
                {v.name}
              </StyledLi>
            ))}
          {defaultValues?.length > 0 &&
            defaultValues.map(v => (
              <StyledLi key={v.id} onMouseDown={() => handleSelect(v)}>
                {v.name}
              </StyledLi>
            ))}
        </StyledUl>
      </StyledDropDown>
      {helpString && <HelpBlock>{helpString}</HelpBlock>}
    </StyledTextInput>
  );
};
