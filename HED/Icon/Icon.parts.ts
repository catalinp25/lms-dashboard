import styled, { css, FlattenSimpleInterpolation } from 'styled-components';
import { Type, Color } from './Icon.types';
import { getFileName } from './Icon.utils';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

export const getIconByType = (type: Type): FlattenSimpleInterpolation => {
  if (type === 'next') {
    return css`
      mask-image: url(${theme.chunks.getStaticPath('/images/sprite-navigation.svg#icon-previous-md')});
      transform: rotate(180deg);
    `;
  }
  if (type === 'drawer-right') {
    return css`
      mask-image: url(${theme.chunks.getStaticPath('/images/sprite-controls.svg#icon-drawer-left-md')});
      transform: rotate(180deg);
    `;
  }
  if (type === 'sort-descending') {
    return css`
      mask-image: url(${theme.chunks.getStaticPath('/images/sprite-controls.svg#icon-sort-ascending-md')});
      transform: rotate(180deg);
    `;
  }
  if (type === 'drop-up') {
    return css`
      mask-image: url(${theme.chunks.getStaticPath('/images/sprite-controls.svg#icon-drop-down-md')});
      transform: rotate(180deg);
    `;
  }
  if (getFileName(type) === 'flags' || getFileName(type) === 'credit-cards') {
    return css`
      color: transparent;
      background-image: url(${theme.chunks.getStaticPath(`/images/sprite-${getFileName(type)}.svg#icon-${type}-md`)});
    `;
  }
  return css`
    mask-image: url(${theme.chunks.getStaticPath(`/images/sprite-${getFileName(type)}.svg#icon-${type}-md`)});
  `;
};

export const StyledIcon = styled.div<{ type: Type; color?: Color }>`
  ${({ type, color }) => css`
    width: 16px;
    height: 16px;
    background-color: ${color || 'currentColor'};
    ${getIconByType(type)}
  `}
`;
