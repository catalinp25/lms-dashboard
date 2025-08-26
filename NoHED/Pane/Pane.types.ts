import { ReactElement } from "react";

export type Value = {
  name: string;
  id: string;
};
type Status = 'active' | 'disabled' | 'normal';

export type Props = {
  id: string;
  values: Value[] | null;
  selected?: string[];
  onSelect?: (id: string) => void;
  onClear?: () => void;
  label?: string;
  errorMessage?: string | ReactElement;
  clearBtn?: boolean;
};

export type SpanProps = {
  status: Status;
};
