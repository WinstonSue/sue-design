
import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('dropdown', {
  testRootProps: false,
  skip: ['sub-menu-debug.tsx'],
});

rootPropsTest(
  'dropdown',
  (Dropdown, props) => (
    <Dropdown
      {...props}
      open
      classNames={{ root: props.className }}
      styles={{ root: props.style }}
      menu={{
        openKeys: ['1'],
        items: [
          {
            key: '1',
            label: 'parent',
            children: [
              {
                key: '2',
                label: 'child',
              },
            ],
          },
        ],
      }}
    >
      <a />
    </Dropdown>
  ),
  {
    findRootElements: () => document.querySelector('.sue-dropdown')!,
  },
);
