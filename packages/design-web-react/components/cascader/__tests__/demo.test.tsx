
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('cascader', {
  testRootProps: false,
});

rootPropsTest('cascader', (Cascader, props) => (
  <Cascader {...props} open options={[{ value: 'bamboo', label: 'Bamboo' }]} />
), {
  findRootElements: () => document.querySelectorAll('.sue-cascader, .sue-cascader-dropdown'),
  expectCount: 2,
});
