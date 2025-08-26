import { Variant } from './AutoTextInput.types';
import React from 'react';
import { PrimaryStyledTextInput, PrimaryInverseStyledTextInput } from './AutoTextInput.parts';

export const Variants: { [Property in Variant]: React.FC } = {
  primary: PrimaryStyledTextInput,
  'primary-inverse': PrimaryInverseStyledTextInput,
};
