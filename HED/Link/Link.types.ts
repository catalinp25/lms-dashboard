import type { IconType } from '@pmc-react-shared/components/HED/Icon';

export type Variant = 'default' | 'inverse';

export type Props = {
  /** Link to resource */
  href?: string;

  /** Set link appearance (variant) */
  variant?: Variant;

  /** Set icon */
  iconType?: IconType;

  /** Allow external styling */
  className?: string;
};
