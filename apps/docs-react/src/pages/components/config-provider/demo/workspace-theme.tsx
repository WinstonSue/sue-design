import { useState } from 'react';
import { Button, ConfigProvider, Input, Menu, Popconfirm, Tabs, theme } from '@w-sue/design-web-react';

export default function WorkspaceTheme() {
  const [dark, setDark] = useState(false);
  const [selected, setSelected] = useState('preferences');
  const [saved, setSaved] = useState(false);
  const [record, setRecord] = useState<'current' | 'trash' | 'deleted'>('current');
  const [canUndo, setCanUndo] = useState(false);
  const appearance = dark ? 'dark' : 'light';
  const controlHeight = 34;

  const items = [
    { type: 'group' as const, label: 'Personal', children: [
      { key: 'preferences', label: 'Preferences', 'aria-current': selected === 'preferences' ? 'page' as const : undefined },
    ] },
    { type: 'group' as const, label: 'Workspace', children: [
      { key: 'trash', label: 'Trash', 'aria-current': selected === 'trash' ? 'page' as const : undefined },
    ] },
  ];

  return (
    <ConfigProvider theme={{
      algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      token: { controlHeight },
      components: {
        Button: { primaryColor: '#fff', primaryBg: '#4338ca', primaryHoverBg: '#4f46e5', primaryActiveBg: '#3730a3' },
      },
    }}>
      <section data-appearance={appearance} style={{ colorScheme: appearance, display: 'grid', gap: 12 }}>
        <h1>Settings</h1>
        <label><input type="checkbox" checked={dark} onChange={(event) => setDark(event.target.checked)} /> Dark theme</label>
        {selected === 'preferences' && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Scope legacy rules to the native control itself. */}
          <select className="example-native-control" aria-label="Native status" style={{ height: controlHeight, font: 'inherit' }}>
            <option value="all">All statuses</option>
          </select>
          <Input aria-label="Filter settings" placeholder="Filter settings" style={{ width: 180 }} />
          <Button type="primary" onClick={() => setSaved(true)}>Apply settings</Button>
        </div>}
        <nav aria-label="Settings sections">
          <Menu mode="inline" selectedKeys={[selected]} onSelect={({ key }) => setSelected(key)} items={items} />
        </nav>
        {selected === 'preferences' ? (
          <section>
            <h2>Preferences</h2>
            <Tabs items={[
              { key: 'display', label: 'Display', children: <><h3>Workspace defaults</h3>
                {saved && <p role="status">Preferences saved</p>}
              </> },
              { key: 'files', label: 'Files', children: <><h3>Sample report</h3>
                {record === 'current' && <Button onClick={() => { setRecord('trash'); setCanUndo(true); }}>Move to trash</Button>}
                {canUndo && <><span role="status">Sample report moved to trash</span>
                  <Button onClick={() => { setRecord('current'); setCanUndo(false); }}>Undo</Button></>}
              </> },
            ]} />
          </section>
        ) : (
          <section>
            <h2>Trash</h2>
            <p>Restored records return to their original location. Permanent deletion cannot be undone.</p>
            {record === 'trash' && <>
              <h3>Sample report</h3>
              <Button onClick={() => { setRecord('current'); setCanUndo(false); }}>Restore</Button>
              <Popconfirm title="Permanently delete Sample report?" onConfirm={() => { setRecord('deleted'); setCanUndo(false); }}>
                <Button danger>Permanently delete</Button>
              </Popconfirm>
            </>}
          </section>
        )}
      </section>
    </ConfigProvider>
  );
}
