import { imageDemoTest } from '../../../tests/shared/imageTest';

describe('TimePicker image', () => {
  imageDemoTest('time-picker', {
    openTriggerClassName: 'sue-picker-dropdown',
  });
});
