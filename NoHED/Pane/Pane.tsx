import React, { useEffect, useRef } from 'react';
import { Props } from './Pane.types';
import { Link } from '@pmc-react-shared/components/HED/Link';
import { LabelFor, Main, StyledPane, StyledSpan, Header, StyledAlert, LinkWrapper } from './Pane.parts';
import noop from 'lodash/noop';
import { P } from '@pmc-react-shared/components/HED/typography/standard-scale';

export const Pane: React.FC<Props> = ({
  id,
  label,
  values,
  errorMessage,
  clearBtn = true,
  selected = [],
  onSelect = noop,
  onClear = noop,
}) => {
  const clearButtonRef = useRef(null);

  const handleClearButtonKeyDown = (e: KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      onClear();
      e.preventDefault();
    }
  };

  useEffect(() => {
    const clearButton = clearButtonRef.current;
    if (clearButton !== null) {
      clearButton.addEventListener('keydown', handleClearButtonKeyDown);
      return () => clearButton.removeEventListener('keydown', handleClearButtonKeyDown);
    }
  });

  if (values === null) {
    return null;
  }
  return (
    <StyledPane>
      <Header>
        {label && (
          <LabelFor data-testid="label" htmlFor={id}>
            {label}
          </LabelFor>
        )}
        {clearBtn && (
          <LinkWrapper onClick={onClear} ref={clearButtonRef} className="btn-clear" data-testid="ClearBtn">
            <Link href="#">
              <P>
                <strong>Clear</strong>
              </P>
            </Link>
          </LinkWrapper>
        )}
      </Header>
      {errorMessage && errorMessage}

      <Main id={id}>
        {values.map(({ name, id }) => {
          const status = selected.includes(id) ? 'active' : errorMessage ? 'disabled' : 'normal';
          return (
            <StyledSpan
              key={id}
              id={id}
              status={status}
              data-testid="styleSpan"
              disabled={status === 'disabled'}
              onClick={() => onSelect(id)}
            >
              {name}
            </StyledSpan>
          );
        })}
      </Main>
    </StyledPane>
  );
};
