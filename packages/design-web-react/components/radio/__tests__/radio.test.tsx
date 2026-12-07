
import Radio, { Button, Group } from '..';
import focusTest from '../../../tests/shared/focusTest';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { act, fireEvent, render } from '../../../tests/utils';
import Form from '../../form';

describe('Radio', () => {
  focusTest(Radio, { refFocus: true });
  mountTest(Radio);
  mountTest(Group);
  mountTest(Button);

  rtlTest(Radio);
  rtlTest(Group);
  rtlTest(Button);

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render correctly', () => {
    const { container } = render(<Radio className="customized">Test</Radio>);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should support uncontrolled checked state', () => {
    const onChange = jest.fn();
    const { getByRole } = render(<Radio onChange={onChange}>Radio</Radio>);
    const input = getByRole('radio');

    expect(input).not.toBeChecked();

    fireEvent.click(input);

    expect(input).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('responses hover events', () => {
    const onMouseEnter = jest.fn();
    const onMouseLeave = jest.fn();

    const { container } = render(<Radio onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} />);

    fireEvent.mouseEnter(container.querySelector('label')!);
    expect(onMouseEnter).toHaveBeenCalled();

    fireEvent.mouseLeave(container.querySelector('label')!);
    expect(onMouseLeave).toHaveBeenCalled();
  });

  it('should use own disabled status first', () => {
    const { getByRole } = render(
      <Form disabled>
        <Radio disabled={false} />
      </Form>,
    );
    expect(getByRole('radio')).not.toBeDisabled();
  });

  it('should obtained correctly disabled status', () => {
    const { getByRole } = render(
      <Form disabled>
        <Radio.Group disabled={false}>
          <Radio />
        </Radio.Group>
      </Form>,
    );
    expect(getByRole('radio')).not.toBeDisabled();
  });

  it('have static property for type detecting', () => {
    expect(Radio.__ANT_RADIO).toBeTruthy();
  });

  it('event bubble should not trigger twice', () => {
    const onClick = jest.fn();
    const onRootClick = jest.fn();

    const { container } = render(
      <div onClick={onRootClick}>
        <Radio onClick={onClick} />
      </div>,
    );

    const frame = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) =>
      window.setTimeout(() => callback(performance.now()), 16),
    );
    const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) =>
      window.clearTimeout(id),
    );
    try {
      // Test the label's forwarded click, then two separate input clicks.
      const input = container.querySelector('input')!;
      const targets = [container.querySelector('label')!, input, input];
      targets.forEach((target, index) => {
        fireEvent.click(target);
        expect(onClick).toHaveBeenCalledTimes(index + 1);
        expect(onRootClick).toHaveBeenCalledTimes(index + 1);
        act(() => {
          vi.advanceTimersByTime(16);
        });
      });
    } finally {
      frame.mockRestore();
      cancel.mockRestore();
    }
  });
  it('should support custom classNames', () => {
    const customClassNames = {
      root: 'custom-root',
      icon: 'custom-icon',
      label: 'custom-label',
    };

    const { container } = render(<Radio classNames={customClassNames}>Test</Radio>);

    const rootElement = container.querySelector<HTMLElement>('.sue-radio-wrapper');
    const iconElement = container.querySelector<HTMLElement>('.sue-radio');
    const labelElement = container.querySelector<HTMLElement>('.sue-radio-label');

    expect(rootElement).toHaveClass('custom-root');
    expect(iconElement).toHaveClass('custom-icon');
    expect(labelElement).toHaveClass('custom-label');
  });

  it('should support custom styles', () => {
    const customStyles = {
      root: { backgroundColor: 'rgb(255, 0, 0)' },
      icon: { backgroundColor: 'rgb(0, 0, 0)' },
      label: { backgroundColor: 'rgb(128, 128, 128)' },
    };

    const { container } = render(<Radio styles={customStyles}>Test</Radio>);

    const rootElement = container.querySelector<HTMLElement>('.sue-radio-wrapper');
    const iconElement = container.querySelector<HTMLElement>('.sue-radio');
    const labelElement = container.querySelector<HTMLElement>('.sue-radio-label');

    expect(rootElement).toHaveStyle({ backgroundColor: customStyles.root.backgroundColor });
    expect(iconElement).toHaveStyle({ backgroundColor: customStyles.icon.backgroundColor });
    expect(labelElement).toHaveStyle({ backgroundColor: customStyles.label.backgroundColor });
  });

  it('should support both classNames and styles', () => {
    const customClassNames = {
      root: 'custom-root',
      icon: 'custom-icon',
      label: 'custom-label',
    };

    const customStyles = {
      root: { backgroundColor: 'rgb(255, 0, 0)' },
      icon: { backgroundColor: 'rgb(0, 0, 0)' },
      label: { backgroundColor: 'rgb(128, 128, 128)' },
    };

    const { container } = render(
      <Radio classNames={customClassNames} styles={customStyles}>
        Test
      </Radio>,
    );

    const rootElement = container.querySelector<HTMLElement>('.sue-radio-wrapper');
    const iconElement = container.querySelector<HTMLElement>('.sue-radio');
    const labelElement = container.querySelector<HTMLElement>('.sue-radio-label');

    // Test classNames
    expect(rootElement).toHaveClass('custom-root');
    expect(iconElement).toHaveClass('custom-icon');
    expect(labelElement).toHaveClass('custom-label');

    // Test styles
    expect(rootElement).toHaveStyle({ backgroundColor: customStyles.root.backgroundColor });
    expect(iconElement).toHaveStyle({ backgroundColor: customStyles.icon.backgroundColor });
    expect(labelElement).toHaveStyle({ backgroundColor: customStyles.label.backgroundColor });
  });
});
