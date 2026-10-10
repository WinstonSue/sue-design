import React from 'react';

import { resetWarned } from '../../_util/warning';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { act, fireEvent, render, waitFakeTimer } from '../../../tests/utils';
import ConfigProvider from '../../config-provider';

const collapseModule = await vi.importActual<typeof import('..')>('..');

describe('Collapse', () => {
  const Collapse = collapseModule.default;
  const Panel = Collapse.Panel;

  mountTest(Collapse);
  mountTest(Panel);
  rtlTest(Collapse);
  rtlTest(Panel);

  const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  // fix React concurrent
  function triggerAllTimer() {
    for (let i = 0; i < 10; i += 1) {
      act(() => {
        jest.runAllTimers();
      });
    }
  }

  beforeEach(() => {
    resetWarned();
  });

  afterEach(() => {
    errorSpy.mockReset();
  });

  afterAll(() => {
    errorSpy.mockRestore();
  });

  it('should support remove expandIcon', () => {
    const { asFragment } = render(
      <Collapse expandIcon={() => null}>
        <Collapse.Panel header="header" />
      </Collapse>,
    );
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('should be able to config size', () => {
    const { container: small } = render(<Collapse size="small" />);
    const { container: large } = render(<Collapse size="large" />);

    expect(small.querySelector('.sue-collapse')).toHaveClass('sue-collapse-small');
    expect(large.querySelector('.sue-collapse')).toHaveClass('sue-collapse-large');
  });

  it('should keep the className of the expandIcon', () => {
    const { container } = render(
      <Collapse
        expandIcon={() => (
          <button type="button" className="custom-expandicon-classname">
            action
          </button>
        )}
      >
        <Collapse.Panel header="header" />
      </Collapse>,
    );

    expect(container.querySelectorAll('.custom-expandicon-classname').length).toBe(1);
  });

  it('should render extra node of panel', () => {
    const { asFragment } = render(
      <Collapse>
        <Collapse.Panel header="header" extra={<button type="button">action</button>} />
        <Collapse.Panel header="header" extra={<button type="button">action</button>} />
      </Collapse>,
    );
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('could be expand and collapse', async () => {
    jest.useFakeTimers();
    const { container } = render(
      <Collapse>
        <Collapse.Panel header="This is panel header 1" key="1">
          content
        </Collapse.Panel>
      </Collapse>,
    );
    expect(container.querySelector('.sue-collapse-item')).not.toHaveClass(
      'sue-collapse-item-active',
    );
    fireEvent.click(container.querySelector('.sue-collapse-header')!);
    await waitFakeTimer();
    expect(container.querySelector('.sue-collapse-item')).toHaveClass('sue-collapse-item-active');
    jest.useRealTimers();
  });

  it('could override default openMotion', () => {
    const { container, asFragment } = render(
      <Collapse openMotion={{}}>
        <Collapse.Panel header="This is panel header 1" key="1">
          content
        </Collapse.Panel>
      </Collapse>,
    );
    fireEvent.click(container.querySelector('.sue-collapse-header')!);
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('should not trigger warning when using items instead of children', () => {
    render(
      <Collapse
        items={[
          {
            key: '1',
            label: 'This is panel header 1',
            children: <p>aaa</p>,
          },
          {
            key: '2',
            label: 'This is panel header 2',
            children: <p>bbb</p>,
          },
          {
            key: '3',
            label: 'This is panel header 3',
            children: <p>ccc</p>,
          },
        ]}
      />,
    );

    expect(errorSpy).not.toHaveBeenCalledWith(
      'Warning: `children` will be removed in next major version. Please use `items` instead.',
    );
  });

  it('should end motion when set activeKey while hiding', async () => {
    jest.useFakeTimers();
    const spiedRAF = jest
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((cb) => setTimeout(cb, 1000 / 60));

    let setActiveKeyOuter: React.Dispatch<React.SetStateAction<string | number | undefined>>;
    const Test: React.FC = () => {
      const [activeKey, setActiveKey] = React.useState<string | number>();
      setActiveKeyOuter = setActiveKey;
      return (
        <div hidden>
          <Collapse activeKey={activeKey}>
            <Collapse.Panel header="header" key="1">
              content
            </Collapse.Panel>
          </Collapse>
        </div>
      );
    };

    const { container } = render(<Test />);

    await act(async () => {
      setActiveKeyOuter('1');
      await Promise.resolve();
    });

    triggerAllTimer();

    expect(container.querySelectorAll('.sue-motion-collapse').length).toBe(0);

    spiedRAF.mockRestore();
    jest.useRealTimers();
  });

  it('ref should work', () => {
    const ref = React.createRef<HTMLDivElement>();
    const panelRef1 = React.createRef<HTMLDivElement>();
    const panelRef2 = React.createRef<HTMLDivElement>();

    const { container } = render(
      <Collapse ref={ref}>
        <Collapse.Panel ref={panelRef1} header="panel header 1" key="1">
          1
        </Collapse.Panel>
        <Collapse.Panel ref={panelRef2} header="panel header 2" key="2">
          2
        </Collapse.Panel>
        <Collapse.Panel header="panel header 3" key="3">
          2
        </Collapse.Panel>
      </Collapse>,
    );

    expect(ref.current).toBe(container.firstChild);
    expect(panelRef1.current).toBe(document.querySelectorAll('.sue-collapse-item')[0]);
    expect(panelRef2.current).toBe(document.querySelectorAll('.sue-collapse-item')[1]);
  });

  it('Collapse.Panel usage', () => {
    const { container } = render(
      <Collapse bordered={false}>
        <Collapse.Panel key="test panel1" header="test panel1">
          test1
        </Collapse.Panel>
        <Collapse.Panel key="test panel2" header="test panel2">
          test2
        </Collapse.Panel>
      </Collapse>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('Check expandIcon aria-label value', () => {
    const { container, rerender } = render(
      <Collapse activeKey="1">
        <Collapse.Panel header="header" key="1" />
      </Collapse>,
    );

    expect(container.querySelector('.sue-collapse-arrow')).toHaveAttribute(
      'aria-label',
      'expanded',
    );

    rerender(
      <Collapse>
        <Collapse.Panel header="header" key="1" />
      </Collapse>,
    );

    expect(container.querySelector('.sue-collapse-arrow')).toHaveAttribute(
      'aria-label',
      'collapsed',
    );
  });

  it('should support borderlessContentBg component token', () => {
    const { container } = render(
      <ConfigProvider
        theme={{
          cssVar: {
            key: 'collapse',
          },
          components: {
            Collapse: {
              borderlessContentBg: 'rgb(255, 0, 0)',
            },
          },
        }}
      >
        <Collapse bordered={false} defaultActiveKey={['1']}>
          <Collapse.Panel header="This is panel header 1" key="1">
            content
          </Collapse.Panel>
        </Collapse>
      </ConfigProvider>,
    );

    expect(container.querySelector('.sue-collapse-panel')).toHaveStyle({
      backgroundColor: 'var(--sue-collapse-borderless-content-bg)',
    });
  });

  it('should support borderlessContentPadding component token', () => {
    const { container } = render(
      <ConfigProvider
        theme={{
          cssVar: {
            key: 'collapse',
          },
          components: {
            Collapse: {
              borderlessContentPadding: '10px',
            },
          },
        }}
      >
        <Collapse bordered={false} defaultActiveKey={['1']}>
          <Collapse.Panel header="This is panel header 1" key="1">
            content
          </Collapse.Panel>
        </Collapse>
      </ConfigProvider>,
    );
    expect(container.querySelector('.sue-collapse-body')).toHaveStyle({
      padding: 'var(--sue-collapse-borderless-content-padding)',
    });
  });

  describe('expandIconPlacement behavior', () => {
    let consoleErrorSpy: jest.SpyInstance;

    beforeEach(() => {
      consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
      consoleErrorSpy.mockRestore();
    });
    it.each([
      { props: {}, expectedClass: 'sue-collapse-icon-placement-start' },
      {
        props: { expandIconPlacement: 'start' },
        expectedClass: 'sue-collapse-icon-placement-start',
      },
      {
        props: { expandIconPlacement: 'end' },
        expectedClass: 'sue-collapse-icon-placement-end',
      },
    ] as Array<{
      props: { expandIconPlacement?: 'start' | 'end' };
      expectedClass: string;
    }>)('should render with $expectedClass for %j', ({ props, expectedClass }) => {
      const { container } = render(
        <Collapse
          {...props}
          items={[{ children: '1', key: '1', label: 'This is panel header 1' }]}
        />,
      );

      expect(container.querySelector('.sue-collapse')).toHaveClass(expectedClass);
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    });
  });
});
