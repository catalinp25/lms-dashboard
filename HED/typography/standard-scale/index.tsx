import React from 'react';
import styled from 'styled-components';

type H1 = { type?: 'alt' | 'catalog' };
export const H1 = styled.span.attrs<H1>(props => ({
  className: props.type ? `h1-${props.type}` : 'h1',
}))<H1>``;

export const H2 = styled.span.attrs({
  className: 'h2',
})``;

export const H3 = styled.span.attrs({
  className: 'h3',
})``;

export const H4 = styled.span.attrs({
  className: 'h4',
})``;

export const H5 = styled.span.attrs({
  className: 'h5',
})``;

export const H6 = styled.span.attrs({
  className: 'h6',
})``;

export const P = styled.div.attrs({
  className: 'p',
})``;
