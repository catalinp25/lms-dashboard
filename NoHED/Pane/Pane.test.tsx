import React, { ReactElement } from 'react';
import { screen, render } from '@testing-library/react';

import { Pane } from './index';

let fakePane: ReactElement = null;
let fakePaneWithclearBtn: ReactElement = null;
const testErrorMessage = 'Test Error Message';

describe('Component: Pane', () => {
  fakePane = (
    <Pane
      id={'TestId'}
      values={[
        {
          id: 'id',
          name: 'value',
        },
      ]}
      label={'Test label'}
      clearBtn={false}
      errorMessage={<p>{testErrorMessage}</p>}
    />
  );
  fakePaneWithclearBtn = (
    <Pane
      id={'TestId2'}
      values={[
        {
          id: 'TestId2',
          name: 'value',
        },
      ]}
      selected={['TestId2', 'TestId2']}
      label={'Test label'}
      clearBtn={true}
    />
  );

  it('should paste label with  text "Test label"', () => {
    render(fakePane);
    expect(screen.getByTestId('label')).toHaveTextContent('Test label');
  });

  it('should not paste label with  text "Test label1"', () => {
    render(fakePane);
    expect(screen.getByTestId('label')).not.toHaveTextContent('Test label1');
  });

  it('should show errorMessage into the component text ', () => {
    render(fakePane);
    expect(screen.getByText(testErrorMessage)).toHaveTextContent(testErrorMessage);
  });

  it('should disabled span if errorMessage is', () => {
    render(fakePane);
    expect(screen.getByTestId('styleSpan')).toBeDisabled();
  });
  it('should show Clear button if it ', () => {
    render(fakePaneWithclearBtn);
    expect(screen.getByTestId('ClearBtn')).toHaveTextContent('Clear');
  });
});
