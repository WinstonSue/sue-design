
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('popover', {
  testRootProps: false,
  skip: ['shift.tsx', 'arrow-point-at-center.tsx'],
});

rootPropsTest(
  'popover',
  (Popover, props) => (
    <Popover
      {...props}
      open
      title="Bamboo"
      content="Little"
      classNames={{ root: props.className }}
      styles={{ root: props.style }}
    >
      <span />
    </Popover>
  ),
  { findRootElements: () => document.querySelector('.sue-popover')! },
);
