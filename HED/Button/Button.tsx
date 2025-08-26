import React from 'react';
import { StyledButton as _StyledButton, Label, IconWrapper } from './Button.parts';
import type { Props } from './Button.types';
import { Variants } from './Button.utils';
import { Icon } from '@pmc-react-shared/components/HED/Icon';

export const Button: React.FC<Props> = props => {
  const { children, className, variant, size, iconType, iconPosition, iconOnly, disabled, onClick } = props;
  const StyledButton = Variants[variant] as typeof _StyledButton;
  return (
    <StyledButton
      {...props}
      type="button"
      variant={variant}
      size={size}
      disabled={disabled}
      iconPosition={iconPosition}
      iconOnly={iconOnly}
      className={className}
      onClick={onClick}
    >
      {!iconOnly && <Label hasIcon={Boolean(iconType)}>{children}</Label>}
      {iconType && (
        <IconWrapper>
          <Icon type={iconType} />
        </IconWrapper>
      )}
    </StyledButton>
  );
};
