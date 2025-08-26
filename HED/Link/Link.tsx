import React from 'react';
import { StyledLink, Label, IconWrapper } from './Link.parts';
import type { Props } from './Link.types';
import { Icon } from '@pmc-react-shared/components/HED/Icon';

export const Link: React.FC<Props> = ({ children, className, href, variant = 'default', iconType }) => {
  return (
    <StyledLink href={href} variant={variant} className={className}>
      <Label>{children}</Label>

      {iconType && (
        <IconWrapper>
          <Icon type={iconType} />
        </IconWrapper>
      )}
    </StyledLink>
  );
};
