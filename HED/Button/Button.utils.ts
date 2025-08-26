import { Variant } from './Button.types';
import React from 'react';
import {
  PrimaryButton,
  PrimaryInverseButton,
  SecondaryButton,
  SecondaryInverseButton,
  TertiaryButton,
  TertiaryInverseButton,
} from './Button.parts';

export const Variants: { [Property in Variant]: React.FC } = {
  primary: PrimaryButton,
  'primary-inverse': PrimaryInverseButton,
  secondary: SecondaryButton,
  'secondary-inverse': SecondaryInverseButton,
  tertiary: TertiaryButton,
  'tertiary-inverse': TertiaryInverseButton,
};
