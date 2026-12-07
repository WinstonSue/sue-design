import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('image', { testRootProps: false });

rootPropsTest('image', undefined, {
  afterRender: (container) => {
    expect(container.querySelector('.sue-image')).toHaveAttribute('id', 'test-id');
  },
});
