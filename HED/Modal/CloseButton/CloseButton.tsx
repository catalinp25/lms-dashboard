import React from 'react';
import { CloseBtnStyled, SpanScreenreader } from './CloseButton.parts';
import { Props } from './CloseButton.types';

export const CloseButton: React.FC<Props> = ({ autofocus, clickEvent }) => {
  return (
    <CloseBtnStyled autoFocus={autofocus} onClick={clickEvent}>
      <SpanScreenreader>Close Headline dialog</SpanScreenreader>
    </CloseBtnStyled>
  );
};
