import * as React from 'react';
import { useState } from 'react';
import {
  ContentWrapper,
  HeaderIcon,
  HeaderLink,
  HeaderPanel,
  HeaderText,
  Paragraph,
  StyledAccordion,
  TextWrapper,
} from './Accordion.parts';
import { Props } from './Accordion.types';

export const Accordion: React.FC<Props> = ({ heading, content, inverse }) => {
  const [visible, setVisibility] = useState(false);

  return (
    <StyledAccordion inverse={inverse}>
      <HeaderPanel
        aria-expanded={visible}
        role="accordion"
        onKeyPress={e => e.key === 'Enter' && setVisibility(!visible)}
        onClick={() => setVisibility(!visible)}
      >
        <HeaderLink tabIndex={0}>
          <HeaderText inverse={inverse}>{heading}</HeaderText>
          <HeaderIcon inverse={inverse} visible={visible} />
        </HeaderLink>
      </HeaderPanel>
      <ContentWrapper inverse={inverse} visible={visible} aria-hidden={!visible} role="accordionpanel">
        <TextWrapper>
          <Paragraph>{content}</Paragraph>
        </TextWrapper>
      </ContentWrapper>
    </StyledAccordion>
  );
};
