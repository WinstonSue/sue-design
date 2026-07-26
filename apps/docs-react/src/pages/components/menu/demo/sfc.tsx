import React, { useEffect, useMemo, useState } from 'react';
import {
  AppstoreOutlined,
  CalendarOutlined,
  LinkOutlined,
  MailOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Divider, Menu, Switch } from '@sue/design-web-react';
import type { GetProp, MenuProps } from '@sue/design-web-react';

type MenuTheme = GetProp<MenuProps, 'theme'>;

/** Equivalent JSX usage of Vue SFC `Menu.Item` / `Menu.SubMenu`. */
const App: React.FC = () => {
  const [mode, setMode] = useState<'vertical' | 'inline'>('inline');
  const [theme, setTheme] = useState<MenuTheme>('light');
  const [collapsed, setCollapsed] = useState(false);
  const [openKeys, setOpenKeys] = useState<string[]>(['sub1']);
  const [cachedOpenKeys, setCachedOpenKeys] = useState<string[]>(['sub1']);
  const [selectedKeys, setSelectedKeys] = useState<string[]>(['1']);

  const inlineCollapsed = mode === 'inline' && collapsed;
  const expandAllChecked = !collapsed && openKeys.length > 0;

  useEffect(() => {
    if (!collapsed) {
      setCachedOpenKeys([...openKeys]);
    }
  }, [openKeys, collapsed]);

  const changeExpanded = (value: boolean) => {
    if (collapsed) {
      return;
    }
    setOpenKeys(value ? ['sub1', 'sub1-2', 'sub2'] : []);
  };

  const changeCollapsed = (value: boolean) => {
    setCollapsed(value);
    if (value) {
      setOpenKeys([]);
    } else {
      setOpenKeys([...cachedOpenKeys]);
    }
  };

  const menuNode = useMemo(
    () => (
      <Menu
        selectedKeys={selectedKeys}
        onSelect={({ selectedKeys: keys }) => setSelectedKeys(keys as string[])}
        openKeys={openKeys}
        onOpenChange={(keys) => setOpenKeys(keys as string[])}
        inlineCollapsed={inlineCollapsed}
        mode={mode}
        theme={theme}
      >
        <Menu.Item key="1" icon={<MailOutlined />}>
          Navigation One
        </Menu.Item>
        <Menu.Item key="2" icon={<CalendarOutlined />}>
          Navigation Two
        </Menu.Item>
        <Menu.SubMenu key="sub1" icon={<AppstoreOutlined />} title="Navigation Two">
          <Menu.Item key="3">Option 3</Menu.Item>
          <Menu.Item key="4">Option 4</Menu.Item>
          <Menu.SubMenu key="sub1-2" title="Submenu">
            <Menu.Item key="5">Option 5</Menu.Item>
            <Menu.Item key="6">Option 6</Menu.Item>
          </Menu.SubMenu>
        </Menu.SubMenu>
        <Menu.SubMenu key="sub2" icon={<SettingOutlined />} title="Navigation Three">
          <Menu.Item key="7">Option 7</Menu.Item>
          <Menu.Item key="8">Option 8</Menu.Item>
          <Menu.Item key="9">Option 9</Menu.Item>
          <Menu.Item key="10">Option 10</Menu.Item>
        </Menu.SubMenu>
        <Menu.Item key="link" icon={<LinkOutlined />}>
          <a href="https://antdv-next.com" target="_blank" rel="noopener noreferrer">
            Antdv Next
          </a>
        </Menu.Item>
      </Menu>
    ),
    [inlineCollapsed, mode, openKeys, selectedKeys, theme],
  );

  return (
    <>
      <Switch checked={mode === 'vertical'} onChange={(value) => setMode(value ? 'vertical' : 'inline')} />
      Change Mode
      <Divider vertical />
      <Switch checked={collapsed} onChange={changeCollapsed} />
      Inline Collapsed
      <Divider vertical />
      <Switch checked={expandAllChecked} disabled={collapsed} onChange={changeExpanded} />
      Expand All
      <Divider vertical />
      <Switch checked={theme === 'dark'} onChange={(value) => setTheme(value ? 'dark' : 'light')} />
      Change Style
      <br />
      <br />
      <div style={{ width: 256 }}>{menuNode}</div>
    </>
  );
};

export default App;
