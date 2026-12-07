
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('badge', { testRootProps: false });

rootPropsTest('badge', undefined, {
  props: { count: 1 },
  findStyleElement: (root) => root.querySelector<HTMLElement>('.sue-badge-count'),
});

rootPropsTest('badge', (Badge, props) => <Badge.Ribbon {...props} />, {
  name: 'Badge.Ribbon',
});
