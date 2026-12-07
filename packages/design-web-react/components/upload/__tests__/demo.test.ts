import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('upload', { skip: ['crop-image.tsx'], testRootProps: false });

rootPropsTest('upload', undefined, {
  props: { children: 'Choose file' },
  findStyleElement: (root) => root.querySelector<HTMLElement>('.sue-upload-select'),
});
