import { Smile } from 'lucide-react'
import * as React from 'react';
;
import { warning } from '@rc-component/util';

import type { ModalFuncProps } from '..';
import Modal from '..';
import { act, fireEvent, render, waitFakeTimer } from '../../../tests/utils';
import App from '../../app';
import ConfigProvider, { defaultPrefixCls } from '../../config-provider';
import type { GlobalConfigProps } from '../../config-provider';
import type { ModalFunc } from '../confirm';
import destroyFns from '../destroyFns';

const { resetWarned } = warning;

(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

const { confirm } = Modal;

// TODO: Remove this. Mock for React 19
vi.mock('react-dom', async () => {
  const realReactDOM = await vi.importActual<any>('react-dom');

  if (realReactDOM.version.startsWith('19')) {
    const realReactDOMClient = await vi.importActual<any>('react-dom/client');
    realReactDOM.createRoot = realReactDOMClient.createRoot;
  }

  return realReactDOM;
});

(global as any).injectPromise = false;
(global as any).rejectPromise = null;

vi.mock('../../_util/ActionButton', async () => {
  const ActionButton = (await vi.importActual<any>('../../_util/ActionButton')).default;
  return {
    default: (props: any) => {
    const { actionFn } = props;
    let mockActionFn: any = actionFn;
    if (actionFn && (global as any).injectPromise) {
      mockActionFn = (...args: any) => {
        let ret = actionFn(...args);

        if (ret.then) {
          let resolveFn: any;
          let rejectFn: any;

          ret = ret.then(
            (v: any) => {
              resolveFn?.(v);
            },
            (e: any) => {
              rejectFn?.(e)?.catch((err: Error) => {
                (global as any).rejectPromise = err;
              });
            },
          );
          ret.then = (resolve: any, reject: any) => {
            resolveFn = resolve;
            rejectFn = reject;
          };
        }

        return ret;
      };
    }
    return <ActionButton {...props} actionFn={mockActionFn} />;
    },
  };
});

describe('Modal.confirm triggers callbacks correctly', () => {
  const configWarp = (conf?: GlobalConfigProps) => {
    ConfigProvider.config({ ...conf, theme: { token: { motion: false } } });
  };
  configWarp();

  // // Mock for @rc-component/util raf
  // window.requestAnimationFrame = callback => {
  //   const ret = window.setTimeout(callback, 16);
  //   return ret;
  // };
  // window.cancelAnimationFrame = id => {
  //   window.clearTimeout(id);
  // };

  // jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
  //   const id = window.setTimeout(callback);
  //   console.log('Mock Raf:', id);
  //   return id;
  // });
  // jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(id => window.clearTimeout(id));

  const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  // Hack error to remove act warning
  const originError = console.error;
  console.error = (...args) => {
    const errorStr = String(args[0]);
    if (errorStr.includes('was not wrapped in act(...)')) {
      return;
    }
    if (errorStr.includes('Static function can not')) {
      return;
    }

    originError(...args);
  };

  beforeEach(() => {
    jest.useFakeTimers();
    (global as any).injectPromise = false;
    (global as any).rejectPromise = null;
  });

  afterEach(async () => {
    errorSpy.mockReset();
    Modal.destroyAll();

    await waitFakeTimer();
    document.body.innerHTML = '';
    configWarp({ prefixCls: defaultPrefixCls, iconPrefixCls: '', holderRender: undefined });
    jest.clearAllTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
    errorSpy.mockRestore();
  });

  function $$(className: string) {
    return document.body.querySelectorAll<HTMLElement>(className);
  }

  async function open(args?: ModalFuncProps) {
    confirm({
      title: 'Want to delete these items?',
      content: 'some descriptions',
      ...args,
    });

    await waitFakeTimer();
  }

  it('should not render title when title not defined', async () => {
    confirm({
      content: 'some descriptions',
    });

    await waitFakeTimer();
    expect(document.querySelector('.sue-modal-confirm-title')).toBe(null);
  });

  it('trigger onCancel once when click on cancel button', async () => {
    const onCancel = jest.fn();
    const onOk = jest.fn();
    await open({
      onCancel,
      onOk,
    });

    $$('.sue-btn')[0].click();
    expect(onCancel.mock.calls.length).toBe(1);
    expect(onOk.mock.calls.length).toBe(0);
  });

  it('trigger onOk once when click on ok button', async () => {
    const onCancel = jest.fn();
    const onOk = jest.fn();
    await open({
      onCancel,
      onOk,
    });

    $$('.sue-btn-primary')[0].click();
    expect(onCancel.mock.calls.length).toBe(0);
    expect(onOk.mock.calls.length).toBe(1);
  });

  it('should allow Modal.confirm without onCancel been set', async () => {
    await open();

    // Third Modal
    $$('.sue-btn')[0].click();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('should allow Modal.confirm without onOk been set', async () => {
    await open();

    // Fourth Modal
    $$('.sue-btn-primary')[0].click();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('should close confirm modal when press ESC', async () => {
    const onCancel = jest.fn();
    Modal.confirm({
      title: 'title',
      content: 'content',
      onCancel,
    });

    await waitFakeTimer();

    expect($$(`.sue-modal-confirm-confirm`)).toHaveLength(1);
    fireEvent.keyDown(window, { key: 'Escape' });

    await waitFakeTimer(0);

    expect($$(`.sue-modal-confirm-confirm`)).toHaveLength(0);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('should not fire twice onOk when button is pressed twice', async () => {
    let resolveFn: VoidFunction;
    const onOk = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveFn = resolve;
        }),
    );
    await open({
      onOk,
    });

    // Load will not clickable
    await waitFakeTimer();
    for (let i = 0; i < 10; i += 1) {
      act(() => {
        $$('.sue-btn-primary')[0].click();
      });
    }
    expect(onOk).toHaveBeenCalledTimes(1);

    // Resolve this promise
    await act(async () => {
      resolveFn!();
      await Promise.resolve();
    });

    // We should test the `Resolve still can not clickable`
    // But it will never real happen in client and
    // test env not support motion with pending status
  });

  it('should not hide confirm when onOk return Promise.resolve', async () => {
    await open({
      onOk: () => Promise.resolve(''),
    });

    $$('.sue-btn-primary')[0].click();
    expect($$('.sue-modal-confirm')).toHaveLength(1);
  });

  it('should emit error when onOk return Promise.reject', async () => {
    (global as any).injectPromise = true;

    const error = new Error('something wrong');
    await open({
      onOk: () => Promise.reject(error),
    });

    $$('.sue-btn-primary')[0].click();

    // wait promise
    await waitFakeTimer();

    expect((global as any).rejectPromise instanceof Error).toBeTruthy();
  });

  it('shows animation when close', async () => {
    await open();

    expect($$('.sue-modal-confirm')).toHaveLength(1);

    await waitFakeTimer();

    $$('.sue-btn')[0].click();

    await waitFakeTimer();

    expect($$('.sue-modal-confirm')).toHaveLength(0);
  });

  it('ok only', async () => {
    await open({ okCancel: false });
    expect($$('.sue-btn')).toHaveLength(1);
    expect($$('.sue-btn')[0].innerHTML).toContain('OK');
  });

  it('allows extra props on buttons', async () => {
    await open({
      okButtonProps: { disabled: true },
      cancelButtonProps: { 'data-test': 'baz' } as ModalFuncProps['cancelButtonProps'],
    });

    expect($$('.sue-btn')).toHaveLength(2);
    expect(($$('.sue-btn')[0].attributes as any)['data-test'].value).toBe('baz');
    expect(($$('.sue-btn')[1] as HTMLButtonElement).disabled).toBe(true);
  });

  describe('should close modals when click confirm button', () => {
    (['info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(type, async () => {
        Modal[type]?.({ title: 'title', content: 'content' });
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);

        $$('.sue-btn')[0].click();
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(0);
      });
    });
  });

  it('should close confirm modal when click cancel button', async () => {
    const onCancel = jest.fn();
    Modal.confirm({
      open: true,
      title: 'title',
      content: 'content',
      onCancel,
    });
    await waitFakeTimer();
    expect($$(`.sue-modal-confirm-confirm`)).toHaveLength(1);
    $$('.sue-btn')[0].click();
    await waitFakeTimer();
    expect($$(`.sue-modal-confirm-confirm`)).toHaveLength(0);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('should close confirm modal when click close button', async () => {
    const onCancel = jest.fn();
    Modal.confirm({
      title: 'title',
      content: 'content',
      closable: true,
      closeIcon: 'X',
      onCancel,
    });
    await waitFakeTimer();
    expect($$(`.sue-modal-close`)).toHaveLength(1);
    $$('.sue-btn')[0].click();
    await waitFakeTimer();
    expect($$(`.sue-modal-close`)).toHaveLength(0);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  describe('should not close modals when click confirm button when onOk has argument', () => {
    (['confirm', 'info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(type, async () => {
        Modal[type]?.({
          title: 'title',
          content: 'content',
          onOk: (_) => null,
        });
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
        $$('.sue-btn-primary')[0].click();

        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
      });
    });
  });

  describe('could be update by new config', () => {
    (['info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(type, async () => {
        const instance = Modal[type]?.({
          title: 'title',
          content: 'content',
        });
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
        expect($$('.sue-modal-confirm-title')[0].innerHTML).toBe('title');
        expect($$('.sue-modal-confirm-content')[0].innerHTML).toBe('content');
        instance.update({
          title: 'new title',
          content: 'new content',
        });

        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
        expect($$('.sue-modal-confirm-title')[0].innerHTML).toBe('new title');
        expect($$('.sue-modal-confirm-content')[0].innerHTML).toBe('new content');
        instance.destroy();
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(0);
      });
    });
  });

  describe('could be update by call function', () => {
    (['info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(type, async () => {
        const instance = Modal[type]?.({
          title: 'title',
          okButtonProps: { loading: true, style: { padding: 20 } },
        });
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
        expect($$('.sue-modal-confirm-title')[0].innerHTML).toBe('title');
        expect($$('.sue-modal-confirm-btns .sue-btn-primary')[0]).toHaveClass('sue-btn-loading');
        expect($$('.sue-modal-confirm-btns .sue-btn-primary')[0]).toHaveStyle({ padding: '20px' });
        instance.update((prevConfig) => ({
          ...prevConfig,
          okButtonProps: {
            ...prevConfig.okButtonProps,
            loading: false,
          },
        }));
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
        expect($$('.sue-modal-confirm-title')[0].innerHTML).toBe('title');
        expect($$('.sue-modal-confirm-btns .sue-btn-primary')[0]).not.toHaveClass(
          'sue-btn-loading',
        );
        expect($$('.sue-modal-confirm-btns .sue-btn-primary')[0]).toHaveStyle({ padding: '20px' });
        instance.destroy();

        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(0);
      });
    });
  });

  describe('could be destroy', () => {
    (['info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(type, async () => {
        const instance = Modal[type]?.({
          title: 'title',
          content: 'content',
        });
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);

        instance.destroy();
        await waitFakeTimer();
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(0);
      });
    });
  });

  it('could be Modal.destroyAll', async () => {
    // Show
    (['info', 'success', 'warning', 'error'] as const).forEach((type) => {
      Modal[type]?.({
        title: 'title',
        content: 'content',
      });
    });

    await waitFakeTimer();

    ['info', 'success', 'warning', 'error'].forEach((type) => {
      expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
    });

    // Destroy
    Modal.destroyAll();

    await waitFakeTimer();

    ['info', 'success', 'warning', 'error'].forEach((type) => {
      expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(0);
    });
  });

  it('prefixCls', async () => {
    await open({ prefixCls: 'custom-modal' });

    expect($$('.custom-modal-mask')).toHaveLength(1);
    expect($$('.custom-modal-wrap')).toHaveLength(1);
    expect($$('.custom-modal-confirm')).toHaveLength(1);
    expect($$('.custom-modal-confirm-body-wrapper')).toHaveLength(1);
    expect($$('.sue-btn')).toHaveLength(2);
  });

  it('should be Modal.confirm without mask', async () => {
    await open({ mask: false });
    expect($$('.sue-modal-mask')).toHaveLength(0);
  });

  it('destroyFns should reduce when instance.destroy', async () => {
    Modal.destroyAll(); // clear destroyFns

    await waitFakeTimer();

    const instances: ReturnType<ModalFunc>[] = [];
    (['info', 'success', 'warning', 'error'] as const).forEach((type) => {
      const instance = Modal[type]?.({
        title: 'title',
        content: 'content',
      });

      // Render modal
      act(() => {
        jest.runAllTimers();
      });

      instances.push(instance);
    });
    const { length } = instances;
    instances.forEach((instance, index) => {
      expect(destroyFns.length).toBe(length - index);

      act(() => {
        instance.destroy();
        jest.runAllTimers();
      });
      expect(destroyFns.length).toBe(length - index - 1);
    });
  });

  it('should warning when pass a string as icon props', async () => {
    confirm({
      content: 'some descriptions',
      icon: 'ab',
    });

    await waitFakeTimer();

    expect(errorSpy).not.toHaveBeenCalled();
    confirm({
      content: 'some descriptions',
      icon: 'question',
    });

    await waitFakeTimer();

    expect(errorSpy).toHaveBeenCalledWith(
      `Warning: [sue: Modal] \`icon\` is using ReactNode instead of string naming. Pass a Lucide or custom icon node instead of \`question\`.`,
    );
  });

  it('icon can be null to hide icon', async () => {
    jest.useFakeTimers();
    confirm({
      title: 'some title',
      content: 'some descriptions',
      icon: null,
    });

    await waitFakeTimer();

    // We check icon is not exist in the body
    expect(document.querySelector('.sue-modal-confirm-body')!.children).toHaveLength(1);
    expect(
      document.querySelector('.sue-modal-confirm-body')!.querySelector('.sue-icon'),
    ).toBeFalsy();

    jest.useRealTimers();
  });

  it('ok button should trigger onOk once when click it many times quickly', async () => {
    const onOk = jest.fn();
    await open({ onOk });

    $$('.sue-btn-primary')[0].click();
    $$('.sue-btn-primary')[0].click();
    expect(onOk).toHaveBeenCalledTimes(1);
  });

  it('ok button should trigger onOk multiple times when onOk has close argument', async () => {
    const onOk = jest.fn();
    await open({
      onOk(close?: any) {
        onOk();
        // @ts-ignore
        (() => {})(close); // do nothing
      },
    });

    $$('.sue-btn-primary')[0].click();
    $$('.sue-btn-primary')[0].click();
    $$('.sue-btn-primary')[0].click();
    expect(onOk).toHaveBeenCalledTimes(3);
  });

  it('should be able to global config rootPrefixCls', async () => {
    configWarp({ prefixCls: 'my', iconPrefixCls: 'bamboo' });
    confirm({ title: 'title', icon: <Smile  /> });

    await waitFakeTimer();

    expect(document.querySelectorAll('.sue-btn').length).toBe(0);
    expect(document.querySelectorAll('.my-btn').length).toBe(2);
    expect(document.querySelectorAll('.my-modal-confirm .lucide-smile').length).toBe(1);
    expect(document.querySelectorAll('.my-modal-confirm').length).toBe(1);
    configWarp({ prefixCls: defaultPrefixCls, iconPrefixCls: undefined });
  });

  it('should be able to config rootPrefixCls', async () => {
    ConfigProvider.config({
      prefixCls: 'my',
      theme: { token: { motion: false } },
    });

    confirm({
      title: 'title',
    });

    await waitFakeTimer();

    expect(document.querySelectorAll('.sue-btn').length).toBe(0);
    expect(document.querySelectorAll('.my-btn').length).toBe(2);
    expect(document.querySelectorAll('.my-modal-confirm').length).toBe(1);
    ConfigProvider.config({
      prefixCls: 'your',
      theme: { token: { motion: false } },
    });
    confirm({
      title: 'title',
    });

    await waitFakeTimer();

    expect(document.querySelectorAll('.sue-btn').length).toBe(0);
    expect(document.querySelectorAll('.your-btn').length).toBe(2);
    expect(document.querySelectorAll('.your-modal-confirm').length).toBe(1);
    ConfigProvider.config({
      prefixCls: defaultPrefixCls,
      theme: { token: { motion: false } },
    });
  });

  it('trigger afterClose once when click on cancel button', async () => {
    const afterClose = jest.fn();
    await open({
      afterClose,
    });
    // first Modal
    $$('.sue-btn')[0].click();
    expect(afterClose).not.toHaveBeenCalled();
    await waitFakeTimer(500);
    expect(afterClose).toHaveBeenCalled();
  });

  it('trigger afterClose once when click on ok button', async () => {
    const afterClose = jest.fn();
    await open({
      afterClose,
    });

    // second Modal
    $$('.sue-btn-primary')[0].click();
    expect(afterClose).not.toHaveBeenCalled();
    await waitFakeTimer(500);
    expect(afterClose).toHaveBeenCalled();
  });

  it('styles', async () => {
    resetWarned();
    await open({ styles: { body: { width: 500 } } });

    const { width } = $$('.sue-modal-confirm-content')[0].style;
    expect(width).toBe('500px');
    expect($$('.sue-modal-body')[0].style.width).toBe('');
  });

  it('styles function should apply body semantic config to confirm content', async () => {
    await open({
      styles: () => ({ body: { width: 500 } }),
    });

    const { width } = $$('.sue-modal-confirm-content')[0].style;
    expect(width).toBe('500px');
    expect($$('.sue-modal-body')[0].style.width).toBe('');
  });

  it('should apply body semantic config to confirm content in App.useApp modal method', async () => {
    const Confirm = () => {
      const { modal } = App.useApp();

      React.useEffect(() => {
        modal.confirm({
          title: 'Bamboo',
          content: 'Little',
          onCancel: () => undefined,
        });
      }, [modal]);

      return null;
    };

    render(
      <ConfigProvider
        modal={{
          classNames: { body: 'custom-confirm-content' },
          styles: { body: { margin: 24 } },
        }}
      >
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );

    await waitFakeTimer();

    const modalBody = document.querySelector<HTMLElement>('.sue-modal-body')!;
    const title = document.querySelector<HTMLElement>('.sue-modal-confirm-title')!;
    const content = document.querySelector<HTMLElement>('.sue-modal-confirm-content')!;

    expect(modalBody).not.toHaveClass('custom-confirm-content');
    expect(modalBody.style.margin).toBe('');
    expect(title.closest('.custom-confirm-content')).toBeFalsy();
    expect(content).toHaveClass('custom-confirm-content');
    expect(content.style.margin).toBe('24px');
  });

  it('should resolve confirm content body semantics with merged Modal props', async () => {
    const Confirm = () => {
      const { modal } = App.useApp();

      React.useEffect(() => {
        modal.confirm({
          title: 'Bamboo',
          content: 'Little',
          onCancel: () => undefined,
        });
      }, [modal]);

      return null;
    };

    render(
      <ConfigProvider
        modal={{
          classNames: ({ props }) => ({
            body: props.focusable?.trap === false ? 'custom-focusable-content' : '',
          }),
          focusable: { trap: false },
          styles: ({ props }) => ({
            body: { width: props.focusable?.trap === false ? 500 : 300 },
          }),
        }}
      >
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );

    await waitFakeTimer();

    const modalBody = document.querySelector<HTMLElement>('.sue-modal-body')!;
    const content = document.querySelector<HTMLElement>('.sue-modal-confirm-content')!;

    expect(modalBody).not.toHaveClass('custom-focusable-content');
    expect(modalBody.style.width).toBe('');
    expect(content).toHaveClass('custom-focusable-content');
    expect(content.style.width).toBe('500px');
  });

  describe('the callback close should be a method when onCancel has a close parameter', () => {
    (['confirm', 'info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(`click the close icon to trigger ${type} onCancel`, async () => {
        jest.useFakeTimers();

        const mock = jest.fn();

        Modal[type]?.({
          closable: true,
          onCancel: (close) => mock(close),
        });

        await waitFakeTimer();

        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
        fireEvent.click($$('.sue-modal-close')[0]);

        await waitFakeTimer();

        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(0);
        expect(mock).toHaveBeenCalledWith(expect.any(Function));

        jest.useRealTimers();
      });
    });

    (['confirm', 'info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(`press ESC to trigger ${type} onCancel`, async () => {
        jest.useFakeTimers();

        const mock = jest.fn();

        Modal[type]?.({
          keyboard: true,
          onCancel: (close) => mock(close),
        });

        await waitFakeTimer();

        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);
        fireEvent.keyDown($$(`.sue-modal-confirm-${type}`)[0], { key: 'Escape' });

        await waitFakeTimer(0);

        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(0);
        expect(mock).toHaveBeenCalledWith(expect.any(Function));

        jest.useRealTimers();
      });
    });

    (['confirm', 'info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(`click the mask to trigger ${type} onCancel`, async () => {
        jest.useFakeTimers();

        const mock = jest.fn();

        Modal[type]?.({
          mask: { closable: true },
          onCancel: (close) => mock(close),
        });

        await waitFakeTimer();

        expect($$('.sue-modal-mask')).toHaveLength(1);
        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(1);

        fireEvent.mouseDown($$('.sue-modal-wrap')[0]);
        fireEvent.click($$('.sue-modal-wrap')[0]);

        await waitFakeTimer();

        expect($$(`.sue-modal-confirm-${type}`)).toHaveLength(0);
        expect(mock).toHaveBeenCalledWith(expect.any(Function));

        jest.useRealTimers();
      });
    });
  });

  it('confirm modal click Cancel button close callback is a function', async () => {
    jest.useFakeTimers();

    const mock = jest.fn();

    Modal.confirm({
      onCancel: (close) => mock(close),
    });

    await waitFakeTimer();

    fireEvent.click($$('.sue-modal-confirm-btns > .sue-btn')[0]);
    await waitFakeTimer();

    expect(mock).toHaveBeenCalledWith(expect.any(Function));

    jest.useRealTimers();
  });

  it('close can close modal when onCancel has a close parameter', async () => {
    jest.useFakeTimers();

    Modal.confirm({
      onCancel: (close) => close(),
    });

    await waitFakeTimer();

    expect($$('.sue-modal-confirm-confirm')).toHaveLength(1);

    fireEvent.click($$('.sue-modal-confirm-btns > .sue-btn')[0]);
    await waitFakeTimer();

    expect($$('.sue-modal-confirm-confirm')).toHaveLength(0);

    jest.useRealTimers();
  });

  it('Update should closable', async () => {
    resetWarned();
    jest.useFakeTimers();
    const errSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const modal = Modal.confirm({});

    modal.update({
      open: true,
    });

    await waitFakeTimer();

    expect($$('.sue-modal-confirm-confirm')).toHaveLength(1);

    $$('.sue-modal-confirm-btns > .sue-btn')[0].click();
    await waitFakeTimer();

    expect($$('.sue-modal-confirm-confirm')).toHaveLength(0);

    jest.useRealTimers();
    errSpy.mockRestore();
  });

  it('null of Footer', async () => {
    Modal.confirm({
      footer: null,
    });

    await waitFakeTimer();

    expect($$('.sue-modal-confirm-btns')).toHaveLength(0);
  });

  it('Update Footer', async () => {
    Modal.confirm({
      footer: (
        <div>
          <button className="custom-modal-footer" type="button">
            Custom Modal Footer
          </button>
        </div>
      ),
    });
    await waitFakeTimer();
    expect($$('.custom-modal-footer')).toHaveLength(1);
  });

  describe('footer', () => {
    (['confirm', 'info', 'success', 'warning', 'error'] as const).forEach((type) => {
      it(`${type} should not render the footer in the default`, async () => {
        Modal[type]({
          content: 'hai',
        });

        await waitFakeTimer();

        expect(document.querySelector(`.sue-modal-footer`)).toBeFalsy();
      });
    });

    it('confirm should render the footer when footer is set', async () => {
      Modal.confirm({
        content: 'hai',
        footer: 'hai',
      });

      await waitFakeTimer();

      expect(document.querySelector(`.sue-modal-container`)).toMatchSnapshot();
    });
  });

  it('warning getContainer be false', async () => {
    resetWarned();
    const warnSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    Modal.confirm({
      getContainer: false,
    });

    await waitFakeTimer();
    expect(warnSpy).toHaveBeenCalledWith(
      'Warning: [sue: Modal] Static method not support `getContainer` to be `false` since it do not have context env.',
    );

    warnSpy.mockRestore();
  });

  it('Should custom footer function work width confirm', async () => {
    Modal.confirm({
      content: 'hai',
      footer: (_, { OkBtn, CancelBtn }) => (
        <>
          <OkBtn />
          <CancelBtn />
          <div className="custom-footer-ele">footer-ele</div>
        </>
      ),
    });

    await waitFakeTimer();

    expect(document.querySelector('.custom-footer-ele')).toBeTruthy();
  });
  it('should be able to config holderRender', async () => {
    configWarp({
      holderRender: (children: React.ReactNode) => (
        <ConfigProvider prefixCls="test" iconPrefixCls="icon">
          {children}
        </ConfigProvider>
      ),
    });
    Modal.confirm({ content: 'hai' });
    await waitFakeTimer();
    expect(document.querySelectorAll('.sue-modal-root')).toHaveLength(0);
    expect(document.querySelectorAll('.test-modal-root')).toHaveLength(1);
    expect(document.querySelectorAll('.test-modal-root .lucide-circle-alert')).toHaveLength(1);
    configWarp({ holderRender: undefined });
  });
  it('should be able to config holderRender config rtl', async () => {
    document.body.innerHTML = '';
    configWarp({
      holderRender: (children: React.ReactNode) => (
        <ConfigProvider direction="rtl">{children}</ConfigProvider>
      ),
    });
    Modal.confirm({ content: 'hai' });
    await waitFakeTimer();
    expect(document.querySelector('.sue-modal-confirm-rtl')).toBeTruthy();

    document.body.innerHTML = '';
    Modal.confirm({ content: 'hai', direction: 'rtl' });
    await waitFakeTimer();
    expect(document.querySelector('.sue-modal-confirm-rtl')).toBeTruthy();

    document.body.innerHTML = '';
    Modal.confirm({ content: 'hai', direction: 'ltr' });
    await waitFakeTimer();
    expect(document.querySelector('.sue-modal-confirm-rtl')).toBeFalsy();
    configWarp({ holderRender: undefined });
  });
  it('should be able to config holderRender and static config', async () => {
    // level 1
    configWarp({ prefixCls: 'prefix-1' });
    Modal.confirm({ content: 'hai' });
    await waitFakeTimer();
    expect(document.querySelectorAll('.prefix-1-modal-root')).toHaveLength(1);
    expect($$('.prefix-1-btn')).toHaveLength(2);
    // level 2
    document.body.innerHTML = '';
    configWarp({
      prefixCls: 'prefix-1',
      holderRender: (children) => <ConfigProvider prefixCls="prefix-2">{children}</ConfigProvider>,
    });
    Modal.confirm({ content: 'hai' });
    await waitFakeTimer();
    expect(document.querySelectorAll('.prefix-2-modal-root')).toHaveLength(1);
    expect($$('.prefix-2-btn')).toHaveLength(2);
    // level 3
    document.body.innerHTML = '';
    configWarp({ prefixCls: 'prefix-3', holderRender: undefined });
    Modal.confirm({ content: 'hai' });
    await waitFakeTimer();
    expect(document.querySelectorAll('.prefix-3-modal-root')).toHaveLength(1);
    expect(document.querySelectorAll('.prefix-3-btn')).toHaveLength(2);
    // clear
    ConfigProvider.config({ prefixCls: defaultPrefixCls, theme: { token: { motion: false } } });
    configWarp({ prefixCls: '', holderRender: undefined });
  });
  it('should be able to config holderRender antd locale', async () => {
    document.body.innerHTML = '';
    configWarp({
      holderRender: (children) => (
        <ConfigProvider locale={{ Modal: { okText: 'test' } } as any}>{children}</ConfigProvider>
      ),
    });
    Modal.confirm({ content: 'hai' });
    await waitFakeTimer();
    expect(document.querySelector('.sue-btn-primary')?.textContent).toBe('test');
    configWarp({ holderRender: undefined });
  });

  it('onCancel and onOk return any results and should be closed', async () => {
    Modal.confirm({ onOk: () => true });
    await waitFakeTimer();
    $$('.sue-btn-primary')[0].click();
    await waitFakeTimer();
    expect(document.querySelector('.sue-modal-root')).toBeFalsy();

    Modal.confirm({ onOk: () => false });
    await waitFakeTimer();
    $$('.sue-btn-primary')[0].click();
    await waitFakeTimer();
    expect(document.querySelector('.sue-modal-root')).toBeFalsy();

    Modal.confirm({ onCancel: () => undefined });
    await waitFakeTimer();
    $$('.sue-btn')[0].click();
    await waitFakeTimer();
    expect(document.querySelector('.sue-modal-root')).toBeFalsy();
  });

  it('focusable.autoFocusButton should working', async () => {
    Modal.confirm({
      title: 'Test',
      content: 'Test content',
      focusable: { autoFocusButton: 'cancel' },
    });

    await waitFakeTimer();

    expect(document.activeElement).toBe(
      document.querySelector('.sue-modal-confirm-btns .sue-btn-default'),
    );
  });

  it('should support focusable global config in App.useApp modal.confirm', () => {
    const classNames = jest.fn(() => ({}));

    const Confirm = () => {
      const { modal } = App.useApp();

      React.useEffect(() => {
        modal.confirm({
          classNames,
          onCancel: () => undefined,
        });
      }, [modal]);

      return null;
    };

    render(
      <ConfigProvider modal={{ focusable: { trap: false, focusTriggerAfterClose: false } }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );

    expect(classNames).toHaveBeenCalledWith(
      expect.objectContaining({
        props: expect.objectContaining({
          focusable: {
            trap: false,
            focusTriggerAfterClose: false,
          },
        }),
      }),
    );
  });

  it('should prefer focusable prop over global config in App.useApp modal.confirm', () => {
    const classNames = jest.fn(() => ({}));

    const Confirm = () => {
      const { modal } = App.useApp();

      React.useEffect(() => {
        modal.confirm({
          classNames,
          focusable: { trap: true },
          onCancel: () => undefined,
        });
      }, [modal]);

      return null;
    };

    render(
      <ConfigProvider modal={{ focusable: { trap: false, focusTriggerAfterClose: false } }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );

    expect(classNames).toHaveBeenCalledWith(
      expect.objectContaining({
        props: expect.objectContaining({
          focusable: {
            trap: true,
            focusTriggerAfterClose: false,
          },
        }),
      }),
    );
  });

  it('should support cancelButtonProps global config', () => {
    const Confirm = () => {
      const { modal } = App.useApp();
      React.useEffect(() => {
        modal.confirm({ onCancel: () => undefined });
      }, []);
      return null;
    };

    render(
      <ConfigProvider modal={{ cancelButtonProps: { size: 'small' } }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );

    expect(
      document.querySelector('.sue-modal-confirm-btns .sue-btn-default.sue-btn-sm'),
    ).toBeTruthy();
  });

  it('should prefer cancelButtonProps prop over cancelButtonProps global config', () => {
    const Confirm = () => {
      const { modal } = App.useApp();
      React.useEffect(() => {
        modal.confirm({
          cancelButtonProps: { size: 'small' },
          onCancel: () => undefined,
        });
      }, []);
      return null;
    };

    render(
      <ConfigProvider modal={{ cancelButtonProps: { size: 'large' } }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );

    expect(
      document.querySelector('.sue-modal-confirm-btns .sue-btn-default.sue-btn-sm'),
    ).toBeTruthy();
  });

  it('should support okButtonProps global config', () => {
    const Confirm = () => {
      const { modal } = App.useApp();
      React.useEffect(() => {
        modal.confirm({
          onOk: () => undefined,
        });
      }, []);
      return null;
    };

    render(
      <ConfigProvider modal={{ okButtonProps: { size: 'small' } }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );

    expect(
      document.querySelector('.sue-modal-confirm-btns .sue-btn-primary.sue-btn-sm'),
    ).toBeTruthy();
  });

  it('should prefer okButtonProps prop over okButtonProps global config', () => {
    const Confirm = () => {
      const { modal } = App.useApp();
      React.useEffect(() => {
        modal.confirm({
          okButtonProps: { size: 'small' },
          onOk: () => undefined,
        });
      }, []);
      return null;
    };

    render(
      <ConfigProvider modal={{ okButtonProps: { size: 'large' } }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );

    expect(
      document.querySelector('.sue-modal-confirm-btns .sue-btn-primary.sue-btn-sm'),
    ).toBeTruthy();
  });

  it('should be able to config info icon', async () => {
    const Confirm = () => {
      const { modal } = App.useApp();
      React.useEffect(() => {
        modal.info({});
      }, []);
      return null;
    };

    render(
      <ConfigProvider modal={{ infoIcon: <span className="custom-info-icon">foobar</span> }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );
    expect(document.querySelector('.custom-info-icon')).toBeTruthy();
  });

  it('should be able to config success icon', async () => {
    const Confirm = () => {
      const { modal } = App.useApp();
      React.useEffect(() => {
        modal.success({});
      }, []);
      return null;
    };

    render(
      <ConfigProvider modal={{ successIcon: <span className="custom-success-icon">foobar</span> }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );
    expect(document.querySelector('.custom-success-icon')).toBeTruthy();
  });

  it('should be able to config error icon', async () => {
    const Confirm = () => {
      const { modal } = App.useApp();
      React.useEffect(() => {
        modal.error({});
      }, []);
      return null;
    };

    render(
      <ConfigProvider modal={{ errorIcon: <span className="custom-error-icon">foobar</span> }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );
    expect(document.querySelector('.custom-error-icon')).toBeTruthy();
  });

  it('should be able to config warning icon', async () => {
    const Confirm = () => {
      const { modal } = App.useApp();
      React.useEffect(() => {
        modal.warning({});
      }, []);
      return null;
    };

    render(
      <ConfigProvider modal={{ warningIcon: <span className="custom-warning-icon">foobar</span> }}>
        <App>
          <Confirm />
        </App>
      </ConfigProvider>,
    );
    expect(document.querySelector('.custom-warning-icon')).toBeTruthy();
  });
});
