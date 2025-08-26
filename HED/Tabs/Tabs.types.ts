import React from 'react';

type Tab = {
  id: string;
  /**
   * Sets a tab value to display in all modes except mobile.
   * React component of any complexity can be passed into.
   * */
  value: React.ReactElement;

  /**
   * Sets a tab value to display only in mobile mode.
   * Only a string can be passed, since it's the only valid child for <option> tag, which is used in mobile mode.
   * Currently used only for 'vertical' tabs variant.
   * */
  textValue?: string;

  /**
   * Sets tabs display mode
   * */
  content: React.ReactElement;
};

export type Variant = 'horizontal' | 'vertical';

export type Props = {
  /** Set tabs display mode */
  variant: Variant;

  /** Set data to render */
  data: Tab[];
};
