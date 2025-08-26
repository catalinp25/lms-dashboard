import React from 'react';
import { render, screen } from '@testing-library/react';
import { CheckBox } from './index';
import '@testing-library/jest-dom';
import noop from 'lodash/noop';

const TEST_LABEL = 'Test label';
const TEST_GROUP = 'test-group';

describe('CheckBox render', () => {
  test('Loads and displays CheckBox', () => {
    render(<CheckBox onChange={noop}>{TEST_LABEL}</CheckBox>);

    const element = screen.getByRole('checkbox', { name: TEST_LABEL });
    expect(element).toBeInTheDocument();
  });

  test('Can be checked', () => {
    render(
      <CheckBox onChange={noop} checked>
        {TEST_LABEL}
      </CheckBox>,
    );

    const element = screen.getByRole('checkbox', { name: TEST_LABEL }) as HTMLInputElement;
    expect(element.checked).toBe(true);
  });

  test('Can be disabled', () => {
    render(
      <CheckBox onChange={noop} disabled>
        {TEST_LABEL}
      </CheckBox>,
    );

    const element = screen.getByRole('checkbox', { name: TEST_LABEL }) as HTMLInputElement;
    expect(element.disabled).toBe(true);
  });

  test('Can be used in form group', () => {
    render(
      <CheckBox onChange={noop} group={TEST_GROUP}>
        {TEST_LABEL}
      </CheckBox>,
    );

    const element = screen.getByRole('checkbox', { name: TEST_LABEL }) as HTMLInputElement;
    expect(element.name).toBe(TEST_GROUP);
  });
});
