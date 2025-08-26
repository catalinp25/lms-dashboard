import React from 'react';

export type Props = {
  autofocus?: boolean;
  clickEvent: (e: React.KeyboardEvent | React.MouseEvent | KeyboardEvent) => void;
};
