import * as React from 'react';
import { Input, Label } from './Radio.parts';
import { Props } from './Radio.types';

export const Radio: React.FC<Props> = ({ group, checked, disabled, onChange, children }) => {
  return (
    <Label>
      <Input type="radio" name={group} checked={checked} disabled={disabled} onChange={onChange} /> {children}
    </Label>
  );
};
