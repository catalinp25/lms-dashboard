import styled, { css } from 'styled-components';

export const StyledCollection = styled.div`
  position: relative;
  width: 100%;
`;

export const CollectionWrapper = styled.div`
  width: 100%;
  padding: 0;
`;

export const CollectionContainer = styled.div.attrs((props: { screenWidth: number }) => ({
  style: {
    width: props.screenWidth,
  },
}))<{ screenWidth: number; collectionWidthMin: number; collectionWidthMax: number }>`
  ${({ collectionWidthMin, collectionWidthMax }) => css`
    position: relative;
    min-width: ${`${collectionWidthMin}px`};
    max-width: ${`${collectionWidthMax}px`};
    margin: 0;
    transition: 0.2s;
    overflow: inherit;
    margin: 0 -15px;
  `}
`;

export const ProductListMobile = styled.div`
  position: relative;
  overflow: auto;
  display: block;
  margin: 0;
  padding: 0;
  user-select: none;
`;

export const ProductList = styled(ProductListMobile)`
  overflow: hidden;
`;

export const ProductTrackMobile = styled.div`
  display: flex;
  position: relative;
  left: 0;
  top: 0;
  margin-left: 0;
  margin-right: 0;
  padding: var(--spacing-5) 0 var(--spacing-20) 0;

  &::after,
  &::before {
    content: '';
    display: table;
    box-sizing: border-box;
  }
`;

export const ProductTrack = styled(ProductTrackMobile).attrs(
  (props: { screenWidth: number; currentShift: number; dragging: boolean }) => ({
    style: {
      transform: `${`translate3d(${-props.currentShift}px, 0px, 0px)`}`,
      transition: `${`transform ${props.dragging ? 0 : 500}ms ease 0s`}`,
    },
  }),
)<{ screenWidth?: number; currentShift?: number; dragging?: boolean }>`
  display: flex;
  position: relative;
  left: 0;
  top: 0;
  margin-left: 0;
  margin-right: 0;

  &::after,
  &::before {
    content: '';
    display: table;
    box-sizing: border-box;
  }
`;

export const ProductSlide = styled.div<{ sidePadding: number }>`
  ${({ sidePadding }) => css`
    display: flex;
    height: auto;
    float: left;
    min-height: 1px;
    opacity: 1;
    padding: ${`0px ${sidePadding}px`};
  `}
`;

export const SlideWrapper = styled.div`
  height: 100%;
  width: 100%;
`;

export const ColWrapper = styled.div.attrs((props: { cardWidth: number }) => ({
  style: {
    width: props.cardWidth,
  },
}))<{
  cardWidth: number;
  sidePadding: number;
  minCardWidth: number;
  maxCardWidth: number;
}>`
  ${({ minCardWidth, maxCardWidth }) => css`
    max-width: ${`${maxCardWidth}px`};
    min-width: ${`${minCardWidth}px`};
  `}
`;

export const ControlDots = styled.ul`
  list-style: none;
  display: block;
  text-align: center;
  padding: 0;
  width: 100%;
  margin: var(--spacing-30) 0 0 var(--spacing-10);
`;

export const Dot = styled.li<{ current: boolean }>`
  ${({ current }) => css`
    position: relative;
    display: inline-block;
    cursor: pointer;
    background: 0;
    margin: 0 10px;
    padding: 0;
    width: ${current ? '16px' : '8px'};
    height: ${current ? '16px' : '8px'};
  `}
`;

export const DotButton = styled.button<{ current: boolean }>`
  ${({ current }) => css`
    border: 0;
    border-radius: 50%;
    display: block;
    outline: 0;
    line-height: 0;
    font-size: 0;
    color: transparent;
    padding: 0;
    box-shadow: 0 1px 2px 0 rgb(0 0 0 / 15%);
    opacity: ${current ? '1' : '0.5'};
    background: ${current ? 'var(--color--text-link)' : 'var(--color--interactive-secondary)'};
    width: ${current ? '16px' : '8px'};
    height: ${current ? '16px' : '8px'};
    cursor: pointer;

    &::before {
      display: ${current ? 'inherit' : 'none'};
      content: '';
      position: absolute;
      width: 14px;
      height: 14px;
      top: 50%;
      left: 50%;
      margin: -7px 0 0 -7px;
      border-radius: 50%;
      background: var(--color--text-link);
      border: 2px solid #fff;
      box-sizing: border-box;
    }

    &:hover {
      opacity: ${current ? '1' : '0.5'};
      background-color: ${current ? 'var(--color--text-link)' : '#151515'};
    }
  `}
`;

export const DotIcon = styled.span``;

export const DotText = styled.span``;
