export type Variant = 'error' | 'warning' | 'success' | 'information';

export type Props = {
  /** Set alert appearance (variant) */
  variant: Variant;

  /** Set inverted theme */
  inverse?: boolean;

  /** Show/hide close button */
  hideClose?: boolean;

  /** Allow external styling */
  className?: string;
};
