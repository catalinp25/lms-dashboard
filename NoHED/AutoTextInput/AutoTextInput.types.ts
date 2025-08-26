import type { IconType } from '@pmc-react-shared/components/HED/Icon';

export type Variant = 'primary' | 'primary-inverse';

export type Type = 'text' | 'email' | 'number';

export type ValueType = {
  id?: string;
  name: string;
};

export type Props = {
  /** Set text-input appearance (variant) */
  variant: Variant;

  /** Set input attributes */
  type: Type;
  id?: string;
  label: string;
  value: string;
  maxLength?: number;
  placeHolder?: string;
  values: ValueType[];
  defaultValues?: ValueType[];
  /** Enable disabled state */
  disabled?: boolean;

  /** Allow external styling */
  className?: string;

  /** Helper string below the input */
  helpString?: string;

  /** Handler when the input changes */
  onChange: (v: string) => void;

  /** Handler when select the dropdown */
  onSelect: (v: ValueType) => void;
};

export type IconProps = {
  /** Set icon */
  iconType?: IconType;
};

export type UlTheme = {
  active: boolean;
};
