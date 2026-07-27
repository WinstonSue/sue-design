import * as React from 'react';

import type { DrawerInstance } from '..';
import Drawer from '..';

describe('Drawer.typescript', () => {
  it('Drawer', () => {
    const onClose = jest.fn();
    const wrapper = (
      <Drawer
        title="Basic Drawer"
        placement="right"
        closable={false}
        onClose={onClose}
        open={false}
      >
        <p>Some contents...</p>
      </Drawer>
    );

    expect(wrapper).toBeTruthy();
  });

  it('Drawer.open returns DrawerInstance', () => {
    const openFn: typeof Drawer.open = Drawer.open;
    type OpenResult = ReturnType<typeof Drawer.open>;
    const _instanceCheck: OpenResult extends DrawerInstance ? true : false = true;
    expect(typeof openFn).toBe('function');
    expect(_instanceCheck).toBe(true);
  });

  it('style and styles props', () => {
    const style: React.CSSProperties = {
      background: '#f00',
    };
    const wrapper = (
      <Drawer
        style={style}
        rootStyle={style}
        styles={{
          header: style,
          body: style,
          section: style,
          wrapper: style,
          mask: style,
        }}
      >
        <p>Some contents...</p>
      </Drawer>
    );
    expect(wrapper).toBeTruthy();
  });
});
