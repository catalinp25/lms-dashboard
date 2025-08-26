import styled from 'styled-components';

export const ModalComponent = styled.div`
  position: fixed;
  z-index: 99999;
`;

export const ModalActive = styled.div`
  display: block;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  overflow: auto;
`;

export const Wrapper = styled.div`
  position: relative;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 8px;
  min-height: unset;
  min-width: unset;
  background-color: var(--color--background-light);

  &.col-12 {
    max-width: 1080px;
  }
  &.col-9 {
    max-width: 810px;
  }
  &.col-8 {
    max-width: 720px;
  }
  &.col-6 {
    max-width: 540px;
  }
  &.col-4 {
    max-width: 360px;
  }
  @media (max-width: 768px) {
    &.col-12 {
      max-width: 1110px;
    }
    &.col-9 {
      max-width: 832.5px;
    }
    &.col-8 {
      max-width: 740px;
    }
    &.col-6 {
      max-width: 555px;
    }
    &.col-4 {
      max-width: 370px;
    }
  }
  @media (max-width: 480px) {
    &.col-12,
    &.col-9,
    &.col-8,
    &.col-6,
    &.col-4 {
      max-width: unset;
    }
  }
`;

export const Backdrop = styled.div`
  position: relative;
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
  height: auto;
  min-height: 100vh;
  padding: 60px;
  background: rgba(0, 0, 0, 0.7);
`;

export const BackdropCloseBtn = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 0;
`;

export const CloseButton = styled.button`
  position: absolute;
  padding: 0;
  height: 35px;
  width: 35px;
  border-radius: unset;
  transition: none;
  top: 5px;
  right: 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  border: 0;
  :hover {
    cursor: pointer;
  }
`;

export const Content = styled.div`
  height: auto;
  overflow: unset;
`;

export const ModalContentWrap = styled.div`
  position: relative;
  padding: 60px 60px 60px;
  overflow-y: auto;
`;

export const ModalContent = styled.div`
  overflow: unset;
`;
