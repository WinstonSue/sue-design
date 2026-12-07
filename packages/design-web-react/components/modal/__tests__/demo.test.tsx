
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('modal', {
  testRootProps: false,
});

rootPropsTest('modal', (Modal, props) => <Modal {...props} open />, {
  findRootElements: () => document.querySelectorAll('.sue-modal'),
  expectCount: 1,
});
