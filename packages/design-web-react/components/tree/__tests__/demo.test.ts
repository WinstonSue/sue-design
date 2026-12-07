import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('tree', {
  skip: ['big-data.tsx', 'virtual-scroll.tsx', 'component-token.tsx', 'directory-debug.tsx'],
  testRootProps: false,
});

rootPropsTest('tree', undefined, {
  props: { treeData: [{ key: 'root', title: 'Root' }] },
  findStyleElement: (root) => root.querySelector<HTMLElement>('.sue-tree-list'),
});
