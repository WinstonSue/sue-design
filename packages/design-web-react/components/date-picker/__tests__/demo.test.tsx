import dayjs from 'dayjs';

import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('date-picker', { skip: ['locale.tsx', 'component-token.tsx'], testRootProps: false });

rootPropsTest('date-picker', (DatePicker, props) => <DatePicker {...props} open value={dayjs()} />, {
  findRootElements: () => document.querySelectorAll('.sue-picker, .sue-picker-dropdown'),
  expectCount: 2,
});

rootPropsTest(
  ['date-picker', 'RangePicker'],
  (RangePicker, props) => <RangePicker {...props} open value={[dayjs(), dayjs()]} />,
  {
    findRootElements: () => document.querySelectorAll('.sue-picker-range, .sue-picker-dropdown'),
    expectCount: 2,
  },
);
