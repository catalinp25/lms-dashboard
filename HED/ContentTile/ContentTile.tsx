import React from 'react';
import {
  StyledContentTile,
  Container,
  Picture,
  Description,
  Title,
  Text,
  Image,
  LinkWrapper,
} from './ContentTile.parts';
import { Props } from './ContentTile.types';
import { Link } from '@pmc-react-shared/components/HED/Link';

export const ContentTile: React.FC<Props> = ({
  image,
  title,
  text,
  linkText,
  linkHref,
  children,
  className,
  border,
  borderColor = 'variant-1',
  borderPosition = 'top',
  customContent,
}) => {
  if (customContent) {
    return (
      <StyledContentTile
        border={border}
        borderColor={borderColor}
        borderPosition={borderPosition}
        className={className}
      >
        {children}
      </StyledContentTile>
    );
  }

  return (
    <StyledContentTile border={border} borderColor={borderColor} borderPosition={borderPosition} className={className}>
      <Container>
        {image && (
          <Picture>
            <Image src={image} alt="" role="presentation" />
          </Picture>
        )}

        <Description>
          <Title as="h2">{title}</Title>
          <Text>{text}</Text>

          {linkText && linkHref && (
            <LinkWrapper>
              <Link href={linkHref} iconType="next">
                {linkText}
              </Link>
            </LinkWrapper>
          )}
        </Description>
      </Container>
    </StyledContentTile>
  );
};
