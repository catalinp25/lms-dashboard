import React from 'react';
import { StyledTextInput as _StyledTextInput, Label, StyledInput, HelpBlock } from './TextInput.parts';
import type { Props } from './TextInput.types';
import { Variants } from './TextInput.utils';

export const TextInput: React.FC<Props> = ({
  variant,
  type,
  id,
  name,
  maxLength,
  placeHolder,
  disabled,
  className,
  helpString,
  iconType,
  isRequired,
}) => {
  const StyledTextInput = Variants[variant] as typeof _StyledTextInput;
  return (
    <StyledTextInput>
      <Label htmlFor={id}>{name}</Label>
      <StyledInput
        type={type}
        id={id}
        name={name}
        maxLength={maxLength}
        placeholder={placeHolder}
        disabled={disabled}
        className={className}
        aria-label={name}
        aria-required={isRequired}
      />
      {helpString && <HelpBlock iconType={iconType}>{helpString}</HelpBlock>}
    </StyledTextInput>
  );
};
