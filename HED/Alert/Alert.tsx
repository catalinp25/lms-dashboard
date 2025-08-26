import React from 'react';
import { P } from '@pmc-react-shared/components/HED/typography/standard-scale';
import { StyledAlert, IconWrapper, Close } from './Alert.parts';
import type { Props } from './Alert.types';
import { Icon, IconType } from '@pmc-react-shared/components/HED/Icon';

const ICON_TYPES = {
  error: 'alert-banner',
  warning: 'warning-banner',
  success: 'success-banner',
  information: 'information-banner',
};

export const Alert: React.FC<Props> = ({ children, className, variant, inverse, hideClose }) => {
  return (
    <StyledAlert inverse={inverse} className={className}>
      <IconWrapper variant={variant} inverse={inverse}>
        <Icon type={ICON_TYPES[variant] as IconType} />
      </IconWrapper>

      <P>{children}</P>

      {!hideClose && (
        <Close>
          <Icon type="close" />
        </Close>
      )}
    </StyledAlert>
  );
};
