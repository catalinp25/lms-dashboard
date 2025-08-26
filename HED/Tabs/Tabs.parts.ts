import styled, { css, FlattenSimpleInterpolation } from 'styled-components';
import { Variant } from './Tabs.types';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

const getTabContainerStyles = (type: Variant): FlattenSimpleInterpolation => {
  switch (type) {
    case 'vertical':
      return css`
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        column-gap: 30px;

        @media screen and ${theme.breakpoints.mobile} {
          grid-template-columns: repeat(6, 1fr);
        }
      `;

    default:
      return css``;
  }
};

const getTabContentStyles = (type: Variant): FlattenSimpleInterpolation => {
  switch (type) {
    case 'horizontal':
      return css``;

    case 'vertical':
      return css`
        background-color: var(--color--background-light);
        color: var(--color--text-primary);
        border-radius: var(--corners-semiround-md);
        box-shadow: var(--shadow);
        grid-column: span 10;

        @media screen and ${theme.breakpoints.mobile} {
          grid-column: span 6;
        }
      `;

    default:
      return css``;
  }
};

const getTabListStylesByType = (type: Variant): FlattenSimpleInterpolation => {
  switch (type) {
    case 'horizontal':
      return css`
        overflow-x: auto;
        color: var(--color--text-primary-inverse);
        scrollbar-width: none;

        &::-webkit-scrollbar {
          display: none;
        }
      `;

    case 'vertical':
      return css`
        flex-direction: column;
        justify-content: flex-start;
        grid-column: span 2;

        @media screen and ${theme.breakpoints.mobile} {
          display: none;
          grid-column: span 6;
        }
      `;
  }
};

const getTabListMobileStylesByType = (type: Variant): FlattenSimpleInterpolation => {
  switch (type) {
    case 'horizontal':
      return css`
        display: none;
      `;

    case 'vertical':
      return css`
        position: relative;
        display: none;
        margin-bottom: var(--spacing-20);

        &::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 4px;
          background: var(--color--interactive-primary);
        }

        @media screen and ${theme.breakpoints.mobile} {
          display: flex;
          grid-column: span 6;
        }
      `;
  }
};

const getTabStylesByType = (type: Variant): FlattenSimpleInterpolation => {
  switch (type) {
    case 'vertical':
      return css`
        font-family: var(--typefamily-primary);
        font-size: 16px !important;
        background-color: var(--color--background-light);
        justify-content: flex-start;
        text-align: left;
        padding: var(--spacing-10) var(--spacing-20);
        border-bottom: 1px solid #fafafa;
        white-space: normal;

        &:after {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 3px;
          height: 100%;
          background: var(--color--interactive-primary);
          border-radius: 0 2px 2px 0;
        }
      `;

    default:
      return css``;
  }
};

export const TabsContainer = styled.div<{ type: Variant }>`
  ${({ type }): FlattenSimpleInterpolation => css`
    ${getTabContainerStyles(type)};
  `}
`;

export const TabList = styled.div<{ type: Variant }>`
  ${({ type }): FlattenSimpleInterpolation => css`
    position: relative;
    z-index: 5;
    display: flex;
    overflow: hidden;

    ${getTabListStylesByType(type)};
  `}
`;

export const TabListMobile = styled.div<{ type: Variant }>`
  ${({ type }): FlattenSimpleInterpolation => css`
    ${getTabListMobileStylesByType(type)};
  `}
`;

export const Tab = styled.button<{ variant: Variant; isActive?: boolean }>`
  ${({ isActive, variant }): FlattenSimpleInterpolation => css`
    cursor: ${isActive ? 'default' : 'pointer'};
    position: relative;
    padding: 0;
    font-family: var(--typefamily-alt);
    font-size: 22px !important;
    color: var(--color--text-secondary);
    font-weight: ${isActive ? 'var(--typeweight--bold)' : 'var(--typeweight--default)'};
    display: flex;
    justify-content: center;
    align-items: center;
    border: none;
    background: none;
    white-space: nowrap;

    &:after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      height: 3px;
      background: var(--color--interactive-primary);
      border-radius: 2px 2px 0 0;
      display: ${isActive ? 'block' : 'none'};
      width: 100%;
    }

    ${getTabStylesByType(variant)};
  `}
`;

export const TabContent = styled.div<{ variant: Variant; isActive?: boolean }>`
  ${({ variant, isActive }): FlattenSimpleInterpolation => css`
    position: relative;
    display: ${isActive ? 'block' : 'none'};
    border-radius: 8px;

    ${getTabContentStyles(variant)};
  `}
`;
