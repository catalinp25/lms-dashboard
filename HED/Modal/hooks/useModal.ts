import React, { useState } from 'react';
export const useModal = (): { isShown: boolean; toggle: (e: React.KeyboardEvent | React.MouseEvent) => void } => {
  const [isShown, setIsShown] = useState<boolean>(false);
  const [callerElem, setCallerElem] = useState(null);

  function toggle(e: React.BaseSyntheticEvent) {
    if (!isShown) {
      setCallerElem(e.currentTarget);
    } else {
      callerElem.focus();
    }
    setIsShown(!isShown);
  }
  return {
    isShown,
    toggle,
  };
};
