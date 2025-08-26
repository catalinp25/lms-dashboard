import * as React from 'react';
import { Input, Label } from './CheckBox.parts';
import { Props } from './CheckBox.types';

export const CheckBox: React.FC<Props> = ({ group, checked, disabled, onChange, children, id }) => {
  return (
    <Label>
      <Input type="CheckBox" name={group} checked={checked} disabled={disabled} onChange={onChange} id={id} />
      {children}
    </Label>
  );
};
