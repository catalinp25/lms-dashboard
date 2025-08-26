import React from 'react';
import { getFileName } from './Icon.utils';
test('Test getFileName function', () => {
  expect(getFileName('menu')).toBe('controls');
  expect(getFileName('visa')).toBe('credit-cards');
  expect(getFileName('flag-ca')).toBe('flags');
  expect(getFileName('group')).toBe('user-account');
});
