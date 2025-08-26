import styled, { css, FlattenSimpleInterpolation } from 'styled-components';
import { Variant } from './Link.types';

export const StyledLink = styled.a<{ variant?: Variant }>`
  ${({ variant }): FlattenSimpleInterpolation => css`
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    font-weight: var(--typeweight--bold);
    text-decoration: none;
    color: ${variant !== 'inverse' ? 'var(--color--text-link)' : 'var(--color--text-link-inverse)'};
    transition: all 0.2s ease-in-out;

    &:hover,
    &:hover * {
      color: ${variant !== 'inverse' ? 'var(--color--text-link-hover)' : 'var(--color--text-link-hover-inverse)'};
      text-decoration: underline;
    }

    &:active,
    &:active * {
      color: ${variant !== 'inverse' ? 'var(--color--text-link-active)' : 'var(--color--text-link-active-inverse)'};
    }

    &:focus,
    &:focus *,
    &:focus-visible,
    &:focus-visible * {
      color: ${variant !== 'inverse' ? 'var(--color--text-link-focus)' : 'var(--color--text-link-hover-inverse)'};
      outline: 1px solid var(--color--interactive-focus);
      outline-offset: 0;
      text-decoration: none;
    }
  `}
`;

export const Label = styled.span``;

export const IconWrapper = styled.div`
  position: relative;
  top: -1px;
  margin-left: var(--spacing-5);
`;
