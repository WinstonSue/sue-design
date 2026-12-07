
import Mentions from '..';
import focusTest from '../../../tests/shared/focusTest';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { act, fireEvent, render } from '../../../tests/utils';
import ConfigProvider from '../../config-provider';
import Form from '../../form';

const { getMentions } = Mentions;

const defaultOptions = [
  { value: 'afc163', label: 'Afc163' },
  { value: 'zombieJ', label: 'ZombieJ' },
  { value: 'yesmeck', label: 'Yesmeck' },
];

function simulateInput(wrapper: ReturnType<typeof render>, text: string, keyEvent?: Event): void {
  const lastChar = text[text.length - 1];
  const myKeyEvent = keyEvent || {
    which: lastChar.charCodeAt(0),
    key: lastChar,
    target: {
      value: text,
      selectionStart: text.length,
    },
  };

  fireEvent.keyDown(wrapper.container.querySelector('textarea')!, myKeyEvent);

  const textareaInstance = wrapper.container.querySelector('textarea');

  if (textareaInstance) {
    textareaInstance.value = text;
    textareaInstance.selectionStart = text.length;
    textareaInstance.selectionStart = text.length;
  }

  if (!keyEvent) {
    fireEvent.change(wrapper.container.querySelector('textarea')!, { target: { value: text } });
  }
  fireEvent.keyUp(wrapper.container.querySelector('textarea')!, myKeyEvent);
}

describe('Mentions', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('getMentions', () => {
    const mentions = getMentions('@light #bamboo cat', { prefix: ['@', '#'] });
    expect(mentions).toEqual([
      { prefix: '@', value: 'light' },
      { prefix: '#', value: 'bamboo' },
    ]);
  });

  it('focus', () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();

    const { container } = render(<Mentions onFocus={onFocus} onBlur={onBlur} />);
    fireEvent.focus(container.querySelector('textarea')!);
    expect(container.querySelector('.sue-mentions')).toHaveClass('sue-mentions-focused');
    expect(onFocus).toHaveBeenCalled();
    fireEvent.blur(container.querySelector('textarea')!);
    act(() => {
      jest.runAllTimers();
    });
    expect(container.querySelector('.sue-mentions')).not.toHaveClass('sue-mentions-focused');
    expect(onBlur).toHaveBeenCalled();
  });

  focusTest(Mentions, { refFocus: true });
  mountTest(Mentions);
  rtlTest(Mentions);

  it('loading', () => {
    const wrapper = render(<Mentions loading />);
    simulateInput(wrapper, '@');
    const popup = wrapper.baseElement.querySelector('.sue-mentions-dropdown');
    expect(popup?.querySelectorAll('li.sue-mentions-dropdown-menu-item')).toHaveLength(1);
    expect(popup?.querySelector('.sue-spin')).toBeInTheDocument();
  });

  it('notFoundContent', () => {
    const wrapper = render(<Mentions notFoundContent={<span className="bamboo-light" />} />);
    simulateInput(wrapper, '@');
    const popup = wrapper.baseElement.querySelector('.sue-mentions-dropdown');
    expect(popup?.querySelectorAll('li.sue-mentions-dropdown-menu-item')).toHaveLength(1);
    expect(popup?.querySelector('.bamboo-light')).toBeInTheDocument();
  });

  it('allowClear', () => {
    const wrapper = render(<Mentions allowClear defaultValue="111" />);
    const textareaInstance = wrapper.container.querySelector('textarea')!;
    expect(textareaInstance.value).toBe('111');
    fireEvent.click(wrapper.container.querySelector('.sue-mentions-clear-icon')!);
    expect(textareaInstance.value).toBe('');
  });

  it('should support allowClear.disabled', () => {
    const { container, rerender } = render(
      <Mentions allowClear={{ clearIcon: 'clear', disabled: true }} defaultValue="111" />,
    );
    expect(container.querySelector('.sue-mentions-clear-icon-hidden')).toBeTruthy();

    rerender(<Mentions allowClear={{ clearIcon: 'clear', disabled: false }} defaultValue="111" />);
    expect(container.querySelector('.sue-mentions-clear-icon-hidden')).toBeFalsy();
  });

  it('should support custom clearIcon', () => {
    const { container } = render(<Mentions allowClear={{ clearIcon: 'clear' }} />);
    expect(container.querySelector('.sue-mentions-clear-icon')?.textContent).toBe('clear');
  });

  describe('allowClear with ConfigProvider', () => {
    it('should inherit allowClear from ConfigProvider when prop is undefined', () => {
      const { container } = render(
        <ConfigProvider mentions={{ allowClear: true }}>
          <Mentions defaultValue="111" />
        </ConfigProvider>,
      );
      expect(container.querySelector('.sue-mentions-clear-icon')).toBeTruthy();
      expect(container.querySelector('.sue-mentions-clear-icon-hidden')).toBeFalsy();
    });

    it('should override ConfigProvider allowClear when prop is false', () => {
      const { container } = render(
        <ConfigProvider mentions={{ allowClear: true }}>
          <Mentions defaultValue="111" allowClear={false} />
        </ConfigProvider>,
      );
      expect(container.querySelector('.sue-mentions-clear-icon')).toBeFalsy();
    });
  });

  it('renders options labels in dropdown', () => {
    const wrapper = render(
      <Mentions style={{ width: '100%' }} options={defaultOptions} />,
    );
    simulateInput(wrapper, '@');
    const { baseElement, container } = wrapper;
    const popup = baseElement.querySelector('.sue-mentions-dropdown')!;
    fireEvent.mouseEnter(popup.querySelector('li.sue-mentions-dropdown-menu-item:last-child')!);
    fireEvent.focus(container.querySelector('textarea')!);
    act(() => {
      jest.runAllTimers();
    });
    expect(
      popup.querySelector('.sue-mentions-dropdown-menu-item-active')?.textContent,
    ).toBe('Yesmeck');
  });

  describe('form disabled', () => {
    it('set Input enabled', () => {
      const { container } = render(
        <Form disabled>
          <ConfigProvider componentDisabled={false}>
            <Form.Item name="textarea1" label="启用">
              <Mentions />
            </Form.Item>
          </ConfigProvider>
          <Form.Item name="textarea" label="禁用">
            <Mentions />
          </Form.Item>
        </Form>,
      );

      expect(container.querySelector('#textarea1[disabled]')).toBeFalsy();
      expect(container.querySelector('#textarea[disabled]')).toBeTruthy();
    });
  });

  describe('Custom Style', () => {
    it('support classNames and styles', () => {
      const customClassNames = {
        root: 'test-root',
        popup: 'test-popup',
        textarea: 'test-textarea',
      };
      const styles = {
        root: { background: 'red' },
        popup: { background: 'green' },
        textarea: { background: 'blue' },
      };
      const wrapper = render(
        <Mentions styles={styles} classNames={customClassNames} options={defaultOptions} />,
      );
      simulateInput(wrapper, '@');
      const { baseElement, container } = wrapper;
      const popup = baseElement.querySelector('.sue-mentions-dropdown')!;
      fireEvent.mouseEnter(
        popup.querySelector('li.sue-mentions-dropdown-menu-item:last-child')!,
      );
      fireEvent.focus(container.querySelector('textarea')!);
      act(() => {
        jest.runAllTimers();
      });
      const root = container.querySelector('.sue-mentions');
      const textarea = container.querySelector('.rc-textarea');
      expect(root).toHaveClass(customClassNames.root);
      expect(popup).toHaveClass(customClassNames.popup);
      expect(textarea).toHaveClass(customClassNames.textarea);
      expect(root).toHaveStyle(styles.root);
      expect(popup).toHaveStyle(styles.popup);
      expect(textarea).toHaveStyle(styles.textarea);
    });
  });
});
