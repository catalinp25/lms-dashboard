export type Props = {
  /** Show/hide modal window */
  isShown: boolean;

  /** Modal window size */
  size: 'col-4' | 'col-6' | 'col-8' | 'col-9' | 'col-12';

  /** onHide event handler */
  onHide: (e: React.KeyboardEvent | React.MouseEvent | KeyboardEvent) => void;

  /** Content for modal window (without header element and close button) */
  modalContentCustom: JSX.Element;

  /** Modal header element (please note that you must use <h#> in the header> */
  header?: JSX.Element;

  /** Show/hide close button */
  closeBtn?: boolean;

  /** Element that replaces the whole modal content (useful for customization) */
  fullCustomBody?: JSX.Element;
};
