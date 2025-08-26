import React from 'react';
import { fireEvent, render, screen, waitFor, cleanup } from '@testing-library/react';
import { InputPhone } from './InputPhone';
import '@testing-library/jest-dom';

const totalCountriesCount = 247;
const testTel = '484-333-3333';

afterEach(cleanup);

describe('InputPhone render', () => {
  test('Loads and displays Input Phone', () => {
    render(<InputPhone />);
    const element = screen.getByRole('combobox');
    expect(element).toBeInTheDocument();
  });

  test('Loads and displays all the countries', async () => {
    render(<InputPhone />);
    const flags = screen.getAllByRole('option');
    expect(flags.length).toBe(totalCountriesCount);
  });

  test('Loads and displays default value', async () => {
    render(<InputPhone initialValue={testTel} />);
    await waitFor(() => {
      const element = screen.getByTestId('phone-input');
      expect((element as HTMLInputElement).defaultValue).toBe(testTel);
    });
  });
});

describe('InputPhone validation', () => {
  test('No error messages in DOM', async () => {
    render(<InputPhone />);
    await waitFor(() => {
      expect(screen.queryByTestId('phone-input-error')).not.toBeInTheDocument();
    });
  });

  test('Value changed and number is valid for USA country', async () => {
    render(<InputPhone initialValue={testTel} />);
    const anotherTestTel = '888-333-3333';
    const element = screen.getByTestId('phone-input');

    fireEvent.change(element, {
      target: { value: anotherTestTel },
    });

    await waitFor(() => expect((element as HTMLInputElement).value).toBe(anotherTestTel));
    await waitFor(() => expect((element as HTMLInputElement).defaultValue).toBe(testTel));
    await waitFor(() => expect(screen.queryByTestId('phone-input-error')).not.toBeInTheDocument());
  });

  test('Value changed and number is invalid for USA country (default country)', async () => {
    render(<InputPhone initialValue={testTel} />);
    const anotherTestTel = '777-777-7777';

    const element = screen.getByTestId('phone-input');

    fireEvent.blur(element, {
      target: { value: anotherTestTel },
    });

    expect((element as HTMLInputElement).defaultValue).toBe(testTel);
    expect((element as HTMLInputElement).value).toBe(anotherTestTel);

    await waitFor(() => {
      // Nothing to match to except test-id, so:
      // eslint-disable-next-line testing-library/prefer-presence-queries
      expect(screen.queryByTestId('phone-input-error')).toBeInTheDocument();
    });
  });
});
