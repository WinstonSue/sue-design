import { renderToString } from 'react-dom/server';

import Splitter from '..';
import { resetWarned } from '../../_util/warning';

describe('Splitter.SSR', () => {
  beforeEach(() => {
    resetWarned();
    document.body.innerHTML = '';
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('px value', () => {
    const str = renderToString(
      <Splitter>
        <Splitter.Panel key="1" defaultSize={23} />
        <Splitter.Panel key="2" />
      </Splitter>,
    );

    const div = document.createElement('div');
    div.innerHTML = str;
    document.body.appendChild(div);
    const separator = div.querySelector('[role="separator"]');
    expect(separator).toHaveAttribute('aria-label', 'Resize panel 1');
    expect(separator?.getAttribute('aria-controls')).toBe(
      div.querySelector('.sue-splitter-panel')?.id,
    );


    expect(div.querySelectorAll('.sue-splitter-panel')[0]).toHaveStyle({
      flexBasis: '23px',
      flexGrow: '0',
    });
    expect(div.querySelectorAll('.sue-splitter-panel')[1]).toHaveStyle({
      flexBasis: 'auto',
      flexGrow: '1',
    });
  });

  it('ptg value', () => {
    const str = renderToString(
      <Splitter>
        <Splitter.Panel key="1" defaultSize="33%" />
        <Splitter.Panel key="2" />
      </Splitter>,
    );

    const div = document.createElement('div');
    div.innerHTML = str;
    document.body.appendChild(div);

    expect(div.querySelectorAll('.sue-splitter-panel')[0]).toHaveStyle({
      flexBasis: '33%',
      flexGrow: '0',
    });
    expect(div.querySelectorAll('.sue-splitter-panel')[1]).toHaveStyle({
      flexBasis: 'auto',
      flexGrow: '1',
    });
  });
});
