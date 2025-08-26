import React from 'react';

export type Props = {
  checked?: boolean;
  group?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  id?: string;
};
