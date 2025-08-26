export type Value = {
  value: string;
  id: string;
};

export type Props = {
  id: string;
  label?: string;
  isLabelVisible?: boolean;
  defaultText?: string;
  initialValue?: string;
  values: Value[];
  errorMessage?: string;
  errorVisible?: boolean;
  helpMessage?: string;
  helpIcon?: boolean;
  helpVisible?: boolean;
  isRequired?: boolean;
  isInverted?: boolean;
  isDisabled?: boolean;
  isMultiple?: boolean;
  isInvalid?: boolean;
  onChange?: (id: string) => void;
};
