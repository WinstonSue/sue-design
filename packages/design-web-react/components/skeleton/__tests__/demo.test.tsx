
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('skeleton');

rootPropsTest('skeleton', (Skeleton, props) => <Skeleton.Avatar {...props} />, {
  name: 'Skeleton.Avatar',
  findStyleElement: (root) => root.querySelector<HTMLElement>('.sue-skeleton-avatar'),
});

rootPropsTest('skeleton', (Skeleton, props) => <Skeleton.Button {...props} />, {
  name: 'Skeleton.Button',
  findStyleElement: (root) => root.querySelector<HTMLElement>('.sue-skeleton-button'),
});

rootPropsTest('skeleton', (Skeleton, props) => <Skeleton.Image {...props} />, {
  name: 'Skeleton.Image',
  findStyleElement: (root) => root.querySelector<HTMLElement>('.sue-skeleton-image'),
});

rootPropsTest('skeleton', (Skeleton, props) => <Skeleton.Input {...props} />, {
  name: 'Skeleton.Input',
  findStyleElement: (root) => root.querySelector<HTMLElement>('.sue-skeleton-input'),
});

rootPropsTest('skeleton', (Skeleton, props) => <Skeleton.Node {...props} />, {
  name: 'Skeleton.Node',
  findStyleElement: (root) => root.querySelector<HTMLElement>('.sue-skeleton-node'),
});
