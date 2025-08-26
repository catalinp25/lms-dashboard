import styled, { css, FlattenSimpleInterpolation } from 'styled-components';
import { Size, Props } from './Button.types';

const getSizeStyles = (size: Size, iconOnly: boolean): FlattenSimpleInterpolation => {
  switch (size) {
    case 'small':
      return css`
        min-height: 27px;
        padding: ${iconOnly ? '3px 6px 0 6px' : '4px 20px 0 20px'};
      `;

    case 'medium':
      return css`
        min-height: 32px;
        padding: ${iconOnly ? '2px 8px 0 8px' : '6px 20px 2px 20px'};
      `;

    case 'large':
      return css`
        min-height: 44px;
        padding: 12px 15px 8px 15px;
      `;
  }
};

export const Label = styled.div<{ hasIcon: boolean }>`
  ${({ hasIcon }): FlattenSimpleInterpolation => css`
    margin-right: ${hasIcon ? 'var(--spacing-10)' : 0};
  `}
`;

export const IconWrapper = styled.div``;

export const StyledButton = styled.button<Props>`
  ${({ size, iconPosition, iconOnly }): FlattenSimpleInterpolation => css`
    display: inline-flex;
    align-items: center;
    font-family: var(--typefamily-primary);
    font-weight: var(--typeweight--bold);
    font-size: var(--typesize-default);
    line-height: var(--leading--1-5);
    white-space: normal;
    text-decoration: none;
    text-align: center;
    justify-content: center;
    color: var(--color--text-primary-inverse);
    background-color: transparent;
    vertical-align: middle;
    border: none;
    cursor: pointer;
    position: relative;
    z-index: 1;
    ${getSizeStyles(size, iconOnly)}

    &::before {
      content: '';
      position: absolute;
      z-index: -1;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      border-radius: var(--button-corners);
      border-width: 0.125em;
      border-style: solid;
      border-color: transparent;
      transition: all 0.125s ease-in-out;
    }

    &:hover,
    &:active,
    &:focus,
    &:focus-visible {
      color: var(--color--text-primary-inverse);
      text-decoration: none;
      transform: none;
      outline: none;

      &::before {
        transform: scale(1.05);
      }
    }

    &:focus,
    &:focus-visible {
      &::before {
        border-color: var(--color--interactive-focus);
      }
    }

    &:active {
      &::before {
        border-color: transparent;
      }
    }

    &:only-of-type {
      margin: 0;
    }

    &[disabled] {
      pointer-events: none;
      color: var(--color--interactive-disabled-02);

      &::before {
        background: var(--color--interactive-disabled-01);
      }

      &:hover,
      &:active,
      &:focus {
        &::before {
          background: var(--color--interactive-disabled-01);
          transform: none;
        }
      }
    }

    ${Label} {
      order: ${iconPosition === 'left' ? 2 : 1};
    }

    ${IconWrapper} {
      order: ${iconPosition === 'left' ? 1 : 2};
      margin-right: ${iconPosition === 'left' ? '10px' : '0'};
      margin-left: ${iconPosition === 'right' ? '10px' : '0'};
      margin: ${iconOnly && '0'};
    }
  `}
`;

export const PrimaryButton = styled(StyledButton)`
  &::before {
    background: var(--color--interactive-primary) border-box;
  }

  &:hover {
    &::before {
      color: var(--color--text-primary-inverse);
      background: var(--color--interactive-primary-hover) border-box;
    }
  }

  &:focus,
  &:focus-visible {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-primary) border-box;
    }
  }

  &:active {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-primary-active) border-box;
    }
  }
`;

export const PrimaryInverseButton = styled(StyledButton)`
  color: var(--color--text-primary-inverse);

  &::before {
    background: var(--color--interactive-primary-inverse);
  }

  &:hover {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-primary-hover-inverse);
    }
  }

  &:focus,
  &:focus-visible {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-primary-inverse);
    }
  }

  &:active {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-primary-active-inverse);
    }
  }

  &[disabled] {
    color: var(--color--interactive-disabled-03);
    &::before {
      background: var(--color--interactive-disabled-02);
    }
    &:hover,
    &:active,
    &:focus {
      &::before {
        background: var(--color--interactive-disabled-02);
      }
    }
  }
`;

export const SecondaryButton = styled(StyledButton)`
  &::before {
    background: var(--color--interactive-secondary) border-box;
  }

  &:hover {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-secondary-hover) border-box;
    }
  }

  &:focus,
  &:focus-visible {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-secondary) border-box;
    }
  }

  &:active {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-secondary-active) border-box;
    }
  }
`;

export const SecondaryInverseButton = styled(StyledButton)`
  color: var(--color--text-secondary);

  &::before {
    background: var(--color--interactive-secondary-inverse);
  }

  &:hover {
    color: var(--color--text-secondary);
    &::before {
      background: var(--color--interactive-secondary-hover-inverse);
    }
  }

  &:focus,
  &:focus-visible {
    color: var(--color--text-secondary);
    background-color: var(--color--field);
    border-color: transparent;
    outline: 0;
    &::before {
      background: var(--color--interactive-secondary-inverse);
    }
  }

  &:active {
    color: var(--color--text-secondary);
    &::before {
      background: var(--color--interactive-secondary-active-inverse);
    }
  }

  &[disabled] {
    color: var(--color--interactive-disabled-03);
    &::before {
      background: var(--color--interactive-disabled-02);
    }
    &:hover,
    &:active,
    &:focus {
      &::before {
        background: var(--color--interactive-disabled-02);
      }
    }
  }
`;

export const TertiaryButton = styled(StyledButton)`
  color: var(--color--text-tertiary);
  transition: color 0.125s ease-in-out;

  &::before {
    border-width: 2px;
    border-style: solid;
    border-color: currentColor;
    background-color: transparent;
  }

  &:hover {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-tertiary-hover);
      border-color: var(--color--interactive-tertiary-hover);
    }
  }

  &:focus,
  &:focus-visible {
    color: var(--color--text-tertiary);
    &::before {
      background: transparent;
    }
  }

  &:active {
    color: var(--color--text-primary-inverse);
    &::before {
      background: var(--color--interactive-tertiary-active);
    }
  }

  &[disabled] {
    color: var(--color--interactive-disabled-01);
    &::before {
      background: transparent;
      border-color: var(--color--interactive-disabled-01);
    }
    &:hover,
    &:active,
    &:focus {
      &::before {
        background: transparent;
      }
    }
  }
`;

export const TertiaryInverseButton = styled(StyledButton)`
  color: var(--color--text-primary-inverse);

  &::before {
    background: transparent;
    border-color: var(--color--interactive-tertiary-inverse);
  }

  &:hover {
    color: var(--color--text-tertiary);
    &::before {
      background: var(--color--interactive-tertiary-hover-inverse);
    }
  }

  &:focus,
  &:focus-visible {
    color: var(--color--text-primary-inverse);
    &::before {
      background: transparent;
    }
  }

  &:active {
    color: var(--color--text-tertiary);
    &::before {
      background: var(--color--interactive-tertiary-active-inverse);
    }
  }

  &[disabled] {
    color: var(--color--interactive-disabled-02);
    &::before {
      background: transparent;
      border-color: var(--color--interactive-disabled-02);
    }
    &:hover,
    &:active,
    &:focus {
      &::before {
        background: transparent;
      }
    }
  }
`;
