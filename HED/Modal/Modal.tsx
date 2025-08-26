import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import {
  Backdrop,
  BackdropCloseBtn,
  ModalActive,
  ModalComponent,
  ModalContent,
  ModalContentWrap,
  Wrapper,
} from './Modal.parts';
import { CloseButton } from './CloseButton';
import { getKeyboardFocusableElements } from './Modal.utils';
import { Props } from './Modal.types';

export const Modal: React.FC<Props> = ({
  isShown,
  onHide,
  modalContentCustom,
  header,
  size,
  closeBtn = true,
  fullCustomBody = false,
}) => {
  const modalRef = useRef(null);

  /**
   * Loop focus inside modal window
   */
  useEffect(() => {
    if (modalRef.current !== null) {
      const focusable = getKeyboardFocusableElements(modalRef.current);
      const lastFocusableElement = focusable[focusable.length - 1];
      const firstFocusableElement = focusable[0];

      lastFocusableElement.addEventListener('keydown', (e: KeyboardEvent) => {
        const isTabPressed = e.key === 'Tab';

        if (isTabPressed && !e.shiftKey && document.activeElement === lastFocusableElement) {
          (firstFocusableElement as HTMLElement).focus();
          e.preventDefault();
        }
      });

      firstFocusableElement.addEventListener('keydown', (e: KeyboardEvent) => {
        const isTabPressed = e.key === 'Tab';

        if (!isTabPressed) {
          return;
        }

        if (e.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            (lastFocusableElement as HTMLElement).focus();
            e.preventDefault();
          }
        }
      });
    }
  });

  /**
   * Press ESC to close the modal window
   */
  useEffect(() => {
    function handleUserKeyPress(e: React.KeyboardEvent | React.MouseEvent | KeyboardEvent) {
      if ((e as React.KeyboardEvent).key === 'Escape' && isShown) {
        onHide(e);
      }
    }

    window.addEventListener('keydown', handleUserKeyPress);
    return () => {
      window.removeEventListener('keydown', handleUserKeyPress);
    };
  }, [isShown, onHide]);

  const modal = (
    <ModalComponent>
      <ModalActive>
        <Backdrop>
          <BackdropCloseBtn onClick={onHide} />
          <div tabIndex={0} />
          <Wrapper className={size} role="dialog" aria-labelledby="dialog1_label" aria-modal="true" ref={modalRef}>
            {fullCustomBody ? (
              fullCustomBody
            ) : (
              <ModalContentWrap>
                {header}
                {closeBtn && <CloseButton autofocus={true} clickEvent={onHide} />}
                <ModalContent tabIndex={0}>{modalContentCustom}</ModalContent>
              </ModalContentWrap>
            )}
          </Wrapper>
          <div tabIndex={0} />
        </Backdrop>
      </ModalActive>
    </ModalComponent>
  );

  return isShown ? ReactDOM.createPortal(modal, document.body) : null;
};
