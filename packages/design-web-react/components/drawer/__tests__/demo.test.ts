import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('drawer', { testRootProps: false });

rootPropsTest('drawer', undefined, {
  props: { open: true },
  findRootElements: () => document.body.querySelector('.sue-drawer-section'),
});
