import styled from 'styled-components';
import { SpanProps } from './Pane.types';
import { Alert } from '@pmc-react-shared/components/HED/Alert';

export const StyledPane = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  height: 100%;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-10);
`;

export const LabelFor = styled.label`
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-minor);
  font-weight: var(--typeweight--default);
  line-height: var(--leading--1-5);
  color: var(--color--text-primary);
  display: block;
  max-width: max-content;
`;

export const StyledSpan = styled.button<SpanProps>`
  font-family: var(--typefamily-primary);
  font-weight: 600;
  font-size: 10px;
  text-align: center;
  padding: 6px 9px;
  border: none;
  background: ${({ status }) =>
    status === 'active'
      ? 'var(--color--ui-03)'
      : status === 'disabled'
      ? 'rgba(155, 161, 173, 0.5)'
      : 'var(--color--ui-01)'};
  color: ${({ status }) =>
    status === 'active'
      ? 'var(--color--text-primary-inverse)'
      : status === 'disabled'
      ? 'rgba(79, 85, 97, 0.5)'
      : 'var(--color--text-primary)'};
  border-radius: 10px;

  ${({ status }) =>
    status !== 'disabled'
      ? '&:hover { cursor: pointer; background: var(--color--ui-03);color: var(--color--text-primary-inverse);}'
      : ''}
`;

export const Main = styled.div`
  order: 1;
  font-family: var(--typefamily-primary);
  font-size: var(--typesize-default);
  font-weight: var(--typeweight--default);
  color: var(--color--text-primary);
  background-color: var(--color--field);
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  margin: -5px;

  > ${StyledSpan} {
    margin: 5px;
  }
`;

export const StyledAlert = styled(Alert)`
  margin-bottom: var(--spacing-15);
`;

export const LinkWrapper = styled.div`
  order: 2;
`;
