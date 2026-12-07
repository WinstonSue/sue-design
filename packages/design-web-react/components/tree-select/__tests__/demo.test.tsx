
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('tree-select', {
  testRootProps: false,
  skip: ['component-token.tsx'],
});

rootPropsTest('tree-select', (TreeSelect, props) => (
  <TreeSelect {...props} open treeData={[{ value: 'bamboo', title: 'Bamboo' }]} />
), {
  findRootElements: () => document.querySelectorAll('.sue-select, .sue-select-dropdown'),
  expectCount: 2,
});
