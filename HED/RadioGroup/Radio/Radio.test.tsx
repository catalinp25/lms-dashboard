import React from 'react';
import { render, screen } from '@testing-library/react';
import { Radio } from './index';
import '@testing-library/jest-dom';
import noop from 'lodash/noop';

const TEST_LABEL = 'Test label';
const TEST_GROUP = 'test-group';

describe('Radio render', () => {
  test('Loads and displays Radio', () => {
    render(<Radio onChange={noop}>{TEST_LABEL}</Radio>);

    const element = screen.getByRole('radio', { name: TEST_LABEL });
    expect(element).toBeInTheDocument();
  });

  test('Can be checked', () => {
    render(
      <Radio onChange={noop} checked>
        {TEST_LABEL}
      </Radio>,
    );

    const element = screen.getByRole('radio', { name: TEST_LABEL }) as HTMLInputElement;
    expect(element.checked).toBe(true);
  });

  test('Can be disabled', () => {
    render(
      <Radio onChange={noop} disabled>
        {TEST_LABEL}
      </Radio>,
    );

    const element = screen.getByRole('radio', { name: TEST_LABEL }) as HTMLInputElement;
    expect(element.disabled).toBe(true);
  });

  test('Can be used in form group', () => {
    render(
      <Radio onChange={noop} group={TEST_GROUP}>
        {TEST_LABEL}
      </Radio>,
    );

    const element = screen.getByRole('radio', { name: TEST_LABEL }) as HTMLInputElement;
    expect(element.name).toBe(TEST_GROUP);
  });
});
