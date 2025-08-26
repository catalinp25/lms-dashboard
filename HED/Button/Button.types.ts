import type { IconType } from '@pmc-react-shared/components/HED/Icon';
import { HTMLAttributes } from 'react';

export type Variant =
  | 'primary'
  | 'primary-inverse'
  | 'secondary'
  | 'secondary-inverse'
  | 'tertiary'
  | 'tertiary-inverse';

export type Size = 'small' | 'medium' | 'large';

export type IconPosition = 'left' | 'right';

export type Props = {
  /** Set button appearance (variant) */
  variant: Variant;

  /** Set button size */
  size: Size;

  /** Enable disabled state */
  disabled?: boolean;

  /** Set icon */
  iconType?: IconType;

  /** Set icon position */
  iconPosition?: IconPosition;

  /** Show icon only (no label) */
  iconOnly?: boolean;

  /** Allow external styling */
  className?: string;

  onClick?: (e: React.MouseEvent<HTMLElement | HTMLButtonElement>) => void;
} & HTMLAttributes<HTMLButtonElement>;

export type WrapperProps = {
  /** Show icon only (no label) */
  iconOnly?: boolean;

  /** Allow external styling */
  className?: string;
};
