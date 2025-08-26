import type { IconType } from '@pmc-react-shared/components/HED/Icon';

export type Variant = 'primary' | 'primary-inverse';

export type Type = 'text' | 'email' | 'number';

export type Props = {
  /** Set text-input appearance (variant) */
  variant: Variant;

  /** Set input attributes */
  type: Type;
  id?: string;
  name: string;
  maxLength?: number;
  placeHolder?: string;

  /** Enable disabled state */
  disabled?: boolean;

  /** Allow external styling */
  className?: string;

  /** Helper string below the input */
  helpString?: string;

  /** Set icon */
  iconType?: IconType;

  /** Required attribute */
  isRequired?: boolean;
};

export type IconProps = {
  /** Set icon */
  iconType?: IconType;
};
