import { useId, useRef, useState, type ComponentRef } from 'react';
import { Alert, Button, ConfigProvider, Select } from '@w-sue/design-web-react';

export default function NativeDialog() {
  const selectId = useId();
  const opener = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const portal = useRef<HTMLDivElement>(null);
  const select = useRef<ComponentRef<typeof Select>>(null);
  const confirm = useRef<HTMLDialogElement>(null);
  const confirmOpener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <Button ref={opener} onClick={() => dialog.current?.showModal()}>Open preferences</Button>
      <dialog
        ref={dialog}
        aria-label="Preferences"
        style={{ overflow: 'visible', width: 'min(360px, calc(100vw - 48px))' }}
        onClose={(event) => {
          if (event.target === event.currentTarget) opener.current?.focus();
        }}
        onKeyDownCapture={(event) => {
          if (event.key === 'Escape' && open) {
            event.preventDefault();
            event.stopPropagation();
            setOpen(false);
            select.current?.focus();
          }
        }}
      >
        <div style={{ maxHeight: 'min(240px, 50dvh)', overflowY: 'auto' }}>
          <h2>Preferences</h2>
          <p>Choose the view to open when you enter the workspace.</p>
          <ConfigProvider getPopupContainer={(trigger) => portal.current ?? trigger?.closest('dialog') ?? document.body}>
            <label htmlFor={selectId}>Default view</label>
            <Select id={selectId} ref={select} virtual={false} open={open} onOpenChange={setOpen}
              defaultValue="list" options={[{ value: 'list', label: 'List' }, { value: 'grid', label: 'Grid' }]} />
          </ConfigProvider>
        </div>
        <div ref={portal}>
          {saved && <div role="status"><Alert type="success" title="Preference saved" /></div>}
        </div>
        <Button ref={confirmOpener} onClick={() => confirm.current?.showModal()}>Save preferences</Button>
        <Button onClick={() => dialog.current?.close()}>Close preferences</Button>
        <dialog ref={confirm} aria-label="Confirm preferences" onClose={() => confirmOpener.current?.focus()}>
          <p>Apply this default view?</p>
          <Button type="primary" onClick={() => { setSaved(true); confirm.current?.close(); }}>Confirm save</Button>
          <Button onClick={() => confirm.current?.close()}>Cancel</Button>
        </dialog>
      </dialog>
    </>
  );
}
