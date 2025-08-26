import * as React from 'react';
import { HiddenContent, HorizontalLine, Button, StyledShowMore, Text, Icon } from './ShowMore.parts';
import { Props } from './ShowMore.types';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const ShowMore: React.FC<Props> = ({ hiddenContent }) => {
  const [expanded, setExpand] = useState(false);
  const buttonText = expanded ? 'Show less' : 'Show more';
  const id = uuidv4();

  return (
    <>
      <HiddenContent visible={expanded} id={`${id} + hiddenBlock`}>
        {hiddenContent}
      </HiddenContent>

      <StyledShowMore>
        <HorizontalLine />

        <Button onClick={() => setExpand(!expanded)} aria-expanded={expanded} aria-controls={`${id} + hiddenBlock`}>
          <Text>{buttonText}</Text>
          <Icon expanded={expanded} />
        </Button>

        <HorizontalLine />
      </StyledShowMore>
    </>
  );
};
