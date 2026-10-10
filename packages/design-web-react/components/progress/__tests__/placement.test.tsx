import React from 'react';
import { Circle } from '@rc-component/progress';

import { render } from '../../../tests/utils';
import ConfigProvider from '../../config-provider';
import Progress from '../progress';
import type { GapPlacement } from '../progress';

vi.mock('@rc-component/progress', async () => {
  const ActualCircle = (await vi.importActual('@rc-component/progress')).Circle;
  return {
    ...await vi.importActual('@rc-component/progress'),
    Circle: jest.fn().mockImplementation((props) => {
      return <ActualCircle {...props} />;
    }),
  };
});

describe('Progress gap placement', () => {
  const mockCircle = Circle as jest.MockedFunction<typeof Circle>;

  beforeEach(() => {
    mockCircle.mockClear();
  });

  afterEach(() => {
    mockCircle.mockClear();
  });

  const demo = (direction: 'rtl' | 'ltr', props: { gapPlacement?: GapPlacement }) => {
    return (
      <ConfigProvider direction={direction}>
        <Progress type="dashboard" percent={30} {...props} />
      </ConfigProvider>
    );
  };

  it.each([
    [
      'should transform gapPlacement="start" to "left" in LTR',
      { direction: 'ltr', props: { gapPlacement: 'start' as const } },
      { gapPosition: 'left' },
    ],
    [
      'should transform gapPlacement="start" to "right" in RTL',
      { direction: 'rtl', props: { gapPlacement: 'start' as const } },
      { gapPosition: 'right' },
    ],
    [
      'should use default "bottom" with no placement',
      { direction: 'ltr', props: {} },
      { gapPosition: 'bottom' },
    ],
  ])('%s', (_, { direction, props }, expected) => {
    render(demo(direction as 'rtl' | 'ltr', props));
    const lastCallIndex = mockCircle.mock.calls.length - 1;
    const circleProps = mockCircle.mock.calls[lastCallIndex][0];

    expect(circleProps.gapPosition).toBe(expected.gapPosition);
  });
});
