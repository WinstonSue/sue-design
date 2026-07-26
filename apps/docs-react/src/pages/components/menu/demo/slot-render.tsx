import React from 'react';
import { ClockCircleFilled } from '@ant-design/icons';
import type { MenuProps } from '@sue/design-web-react';
import { Menu } from '@sue/design-web-react';
import { createStyles } from 'antd-style';

type MenuItem = Required<MenuProps>['items'][number];

const useStyles = createStyles(() => ({
  label: {
    fontWeight: 500,
  },
  extra: {
    color: '#1677ff',
    fontSize: 12,
    marginInlineStart: 8,
  },
  icon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 16,
    height: 16,
    borderRadius: '50%',
    fontSize: 10,
    color: '#fff',
    background: '#1677ff',
  },
}));

function withSlotRender(items: MenuItem[], styles: ReturnType<typeof useStyles>['styles']): MenuItem[] {
  return items.map((item) => {
    if (!item || typeof item !== 'object') {
      return item;
    }

    if ('type' in item && item.type === 'divider') {
      return item;
    }

    const key = 'key' in item ? item.key : undefined;
    const children = 'children' in item ? item.children : undefined;
    const isGroup = 'type' in item && item.type === 'group';
    const labelText = 'label' in item ? item.label : undefined;

    const next: MenuItem = {
      ...item,
      icon: key ? (
        <span className={styles.icon}>
          <ClockCircleFilled />
        </span>
      ) : undefined,
      label: (
        <span>
          <span className={styles.label}>{labelText}</span>
          {key && !children && !isGroup ? <span className={styles.extra}>#{String(key)}</span> : null}
        </span>
      ),
    };

    if (children) {
      return {
        ...next,
        children: withSlotRender(children as MenuItem[], styles),
      } as MenuItem;
    }

    return next;
  });
}

const baseItems: MenuItem[] = [
  {
    key: 'sub1',
    label: 'Navigation One',
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '1', label: 'Option 1' },
          { key: '2', label: 'Option 2' },
        ],
      },
      {
        key: 'g2',
        label: 'Item 2',
        type: 'group',
        children: [
          { key: '3', label: 'Option 3' },
          { key: '4', label: 'Option 4' },
        ],
      },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    children: [
      { key: '5', label: 'Option 5' },
      { key: '6', label: 'Option 6' },
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          { key: '7', label: 'Option 7' },
          { key: '8', label: 'Option 8' },
        ],
      },
    ],
  },
  {
    type: 'divider',
  },
  {
    key: 'sub4',
    label: 'Navigation Three',
    children: [
      { key: '9', label: 'Option 9' },
      { key: '10', label: 'Option 10' },
      { key: '11', label: 'Option 11' },
      { key: '12', label: 'Option 12' },
    ],
  },
  {
    key: 'grp',
    label: 'Group',
    type: 'group',
    children: [
      { key: '13', label: 'Option 13' },
      { key: '14', label: 'Option 14' },
    ],
  },
];

/** Vue slot-render → React item label/icon render functions. */
const App: React.FC = () => {
  const { styles } = useStyles();
  const items = withSlotRender(baseItems, styles);

  return (
    <Menu
      style={{ width: 320 }}
      defaultOpenKeys={['sub1']}
      defaultSelectedKeys={['1']}
      mode="inline"
      items={items}
    />
  );
};

export default App;
