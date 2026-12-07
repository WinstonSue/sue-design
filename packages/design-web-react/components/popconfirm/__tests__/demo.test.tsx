
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('popconfirm', {
  testRootProps: false,
  skip: ['shift.tsx'],
});

rootPropsTest(
  'popconfirm',
  (Popconfirm, props) => (
    <Popconfirm
      {...props}
      open
      title="Confirm action"
      classNames={{ root: props.className }}
      styles={{ root: props.style }}
    >
      <span />
    </Popconfirm>
  ),
  {
    findRootElements: () => document.querySelector('.sue-popover')!,
  },
);
