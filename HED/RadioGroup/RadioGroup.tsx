import * as React from 'react';
import { StyledRadioGroup } from './RadioGroup.parts';
import { Props } from './RadioGroup.types';

export const RadioGroup: React.FC<Props> = ({ variant = 'horizontal', children }) => {
  return <StyledRadioGroup variant={variant}>{children}</StyledRadioGroup>;
};
