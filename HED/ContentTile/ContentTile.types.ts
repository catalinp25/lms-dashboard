export type Props = {
  /** Set title */
  title?: string;

  /** Set tile content text */
  text?: string;

  /** Set image (URL) */
  image?: string;

  /** Set CTA link text */
  linkText?: string;

  /** Set CTA link URL */
  linkHref?: string;

  /** Show colored border */
  border?: boolean;

  /** Position of the border */
  borderPosition?: 'top' | 'bottom';

  /** Border color */
  borderColor?: 'variant-1' | 'variant-2' | 'variant-3';

  /** Show custom content instead of predefined */
  customContent?: boolean;

  className?: string;
};
