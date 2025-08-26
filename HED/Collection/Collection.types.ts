export type Props = {
  /** Header for the collection */
  header?: string;
  /** Elements that will be inside */
  items: JSX.Element[];
  /** Maximum count of items for one page  */
  itemPageCountMax: number;
  /** Minimum count of items for one page  */
  itemPageCountMin: number;
  /** Maximum width for one item */
  maxCardWidth: number;
  /** Minimum width for one item */
  minCardWidth?: number;
  /** Side padding for every single item for each side (left and right) */
  sidePadding?: number;
  /** Maximum cards is 9 by default */
  maxCardCount?: number;
};
