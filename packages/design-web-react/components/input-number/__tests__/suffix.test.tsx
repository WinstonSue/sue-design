import React from 'react';

import InputNumber from '..';
import { fireEvent, render } from '../../../tests/utils';

describe('suffix', () => {
  it('should support suffix prop', () => {
    const { container } = render(<InputNumber suffix={<i>hello</i>} />);
    expect(container.querySelector('.sue-input-number-suffix')).toBeInTheDocument();
  });

  it('should trigger focus when suffix is clicked', () => {
    const { container } = render(<InputNumber suffix={<i>antd</i>} />);

    const mockFocus = jest.spyOn(container.querySelector('input')!, 'focus');
    fireEvent.mouseDown(container.querySelector('i')!);
    expect(mockFocus).toHaveBeenCalled();
  });

  it.each([
    ['controls=false', { controls: false }],
    ['disabled', { disabled: true }],
    ['readOnly', { readOnly: true }],
  ])('should not show the control buttons when inputNumber is %s', (_, props) => {
    const { container } = render(<InputNumber suffix="RMB" style={{ width: '100%' }} {...props} />);
    expect(container.querySelector('.sue-input-number-without-controls')).toBeTruthy();
  });
});
