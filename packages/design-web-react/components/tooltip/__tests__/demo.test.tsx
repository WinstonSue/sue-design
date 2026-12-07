
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('tooltip', {
  testRootProps: false,
  skip: ['shift.tsx', 'debug.tsx'],
});

rootPropsTest(
  'tooltip',
  (Tooltip, props) => (
    <Tooltip
      {...props}
      open
      title="Bamboo"
      classNames={{ root: props.className }}
      styles={{ root: props.style }}
    >
      <span />
    </Tooltip>
  ),
  {
    findRootElements: () => document.querySelector('.sue-tooltip')!,
  },
);
