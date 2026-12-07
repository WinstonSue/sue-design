import dayjs from 'dayjs';

import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('time-picker', {
  testRootProps: false,
});

rootPropsTest('time-picker', (TimePicker, props) => <TimePicker {...props} open value={dayjs()} />, {
  findRootElements: () => document.querySelectorAll('.sue-picker, .sue-picker-dropdown'),
  expectCount: 2,
});
