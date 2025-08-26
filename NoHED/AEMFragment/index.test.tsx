import React from 'react';
import { transform } from './index';

beforeEach(() => {
  process.env.NEXT_PUBLIC_AEM_FRAGMENTS_URL = 'https://pearson-dev2.pearson.com';
});

test('Test link transformation', () => {
  const node = {
    attribs: {
      rel: 'stylesheet',
      href: '/link.css',
      type: 'text/css',
    },
    name: 'link',
    type: 'tag',
  };
  const expectedResult = document.createElement('link');
  expectedResult.rel = 'stylesheet';
  expectedResult.type = 'text/css';
  expectedResult.href = 'https://pearson-dev2.pearson.com/link.css';

  const result = transform(node, 0);

  expect(result).toMatchObject(expectedResult);
});

test('Test script transformation', () => {
  const node = {
    attribs: {
      src: '/src',
    },
    name: 'script',
    type: 'script',
  };

  const result = transform(node, 0);

  expect(result).toBeNull();
});
