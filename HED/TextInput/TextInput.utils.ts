import { Variant } from './TextInput.types';
import React from 'react';
import { PrimaryStyledTextInput, PrimaryInverseStyledTextInput } from './TextInput.parts';

export const Variants: { [Property in Variant]: React.FC } = {
  primary: PrimaryStyledTextInput,
  'primary-inverse': PrimaryInverseStyledTextInput,
};
