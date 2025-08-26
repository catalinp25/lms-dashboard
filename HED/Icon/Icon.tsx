import React from 'react';
import { Props } from './Icon.types';
import { StyledIcon } from './Icon.parts';

export const Icon: React.FC<Props> = ({ type, color, className = 'right' }) => {
  return <StyledIcon type={type} color={color} className={className} />;
};
