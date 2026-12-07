import type { PickerPanelProps } from '@rc-component/picker';
import dayjsGenerateConfig from '@rc-component/picker/generate/dayjs';
import type { Locale } from '@rc-component/picker/interface';
import Dayjs from 'dayjs';
import MockDate from 'mockdate';

import Calendar from '..';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { fireEvent, render } from '../../../tests/utils';
import ConfigProvider from '../../config-provider';
import enUS from '../../locale/en_US';
import Group from '../../radio/group';
import Button from '../../radio/radioButton';
import Select from '../../select';
import type { DefaultOptionType } from '../../select';
import Header from '../Header';
import type { CalendarHeaderProps } from '../Header';
import zhCN from '../locale/zh_CN';

import 'dayjs/locale/zh-cn';

const ref: {
  calendarProps?: PickerPanelProps;
  calendarHeaderProps?: CalendarHeaderProps<unknown>;
} = {};

vi.mock('../Header', async () => {
  const HeaderModule = await vi.importActual<any>('../Header');
  const HeaderComponent = HeaderModule.default;
  return {
    default: (props: CalendarHeaderProps<any>) => {
      ref.calendarHeaderProps = props;
      return <HeaderComponent {...props} />;
    },
  };
});

vi.mock('@rc-component/picker', async () => {
  const RcPicker = await vi.importActual<any>('@rc-component/picker');
  const PickerPanelComponent = RcPicker.PickerPanel;
  return {
    ...RcPicker,
    PickerPanel: (props: PickerPanelProps) => {
      ref.calendarProps = props;
      return <PickerPanelComponent {...props} />;
    },
  };
});

describe('Calendar', () => {
  mountTest(Calendar);
  rtlTest(() => <Calendar defaultValue={Dayjs('2016-11-22')} />, true);

  function openSelect(wrapper: HTMLElement, className: string) {
    let target = wrapper.querySelector(className)!;
    target = target.querySelector('.sue-select') || target;
    fireEvent.mouseDown(target);
  }

  function findSelectItem(wrapper: HTMLElement) {
    return wrapper.querySelectorAll('.sue-select-item-option')!;
  }

  function clickSelectItem(wrapper: HTMLElement, index = 0) {
    fireEvent.click(findSelectItem(wrapper)[index]);
  }

  it('should be able to set undefined or null', () => {
    expect(() => {
      render(<Calendar value={null as any} />);
    }).not.toThrow();

    expect(() => {
      render(<Calendar value={undefined} />);
    }).not.toThrow();
  });

  it('Calendar should be selectable', () => {
    MockDate.set(Dayjs('2000-01-01').valueOf());

    const onSelect = jest.fn();
    const onChange = jest.fn();
    const { container } = render(<Calendar onSelect={onSelect} onChange={onChange} />);

    fireEvent.click(container.querySelector('.sue-picker-cell')!);
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), { source: 'date' });

    const value = onSelect.mock.calls[0][0];
    expect(Dayjs.isDayjs(value)).toBe(true);

    expect(onChange).toHaveBeenCalled();

    MockDate.reset();
  });

  it('only Valid range should be selectable', () => {
    const onSelect = jest.fn();
    const validRange: [Dayjs.Dayjs, Dayjs.Dayjs] = [Dayjs('2018-02-02'), Dayjs('2018-02-18')];
    const wrapper = render(
      <Calendar onSelect={onSelect} validRange={validRange} defaultValue={Dayjs('2018-02-02')} />,
    );
    fireEvent.click(wrapper.container.querySelectorAll('[title="2018-02-01"]')[0]);
    fireEvent.click(wrapper.container.querySelectorAll('[title="2018-02-02"]')[0]);
    expect(onSelect.mock.calls.length).toBe(1);
  });

  it('dates other than in valid range should be disabled', () => {
    const onSelect = jest.fn();
    const validRange: [Dayjs.Dayjs, Dayjs.Dayjs] = [Dayjs('2018-02-02'), Dayjs('2018-02-18')];
    const { container } = render(
      <Calendar onSelect={onSelect} validRange={validRange} defaultValue={Dayjs('2018-02-02')} />,
    );
    fireEvent.click(container.querySelector('[title="2018-02-20"]')!);
    const elem = container
      .querySelector('[title="2018-02-20"]')!
      .className.includes('sue-picker-cell-disabled');
    expect(elem).toBe(true);
    expect(onSelect.mock.calls.length).toBe(0);
  });

  it('months other than in valid range should be disabled', () => {
    const onSelect = jest.fn();
    const validRange: [Dayjs.Dayjs, Dayjs.Dayjs] = [Dayjs('2018-02-02'), Dayjs('2018-05-18')];
    const { container } = render(
      <Calendar
        onSelect={onSelect}
        validRange={validRange}
        defaultValue={Dayjs('2018-02-02')}
        mode="year"
      />,
    );
    expect(
      container.querySelector('[title="2018-01"]')?.className.includes('sue-picker-cell-disabled'),
    ).toBe(true);
    expect(
      container.querySelector('[title="2018-02"]')?.className.includes('sue-picker-cell-disabled'),
    ).toBe(false);
    expect(
      container.querySelector('[title="2018-06"]')?.className.includes('sue-picker-cell-disabled'),
    ).toBe(true);
    fireEvent.click(container.querySelector('[title="2018-01"]')!);
    fireEvent.click(container.querySelector('[title="2018-03"]')!);
    expect(onSelect.mock.calls.length).toBe(1);
  });

  it.each([
    [0, ['Sep', 'Oct', 'Nov', 'Dec']],
    [1, ['Jan', 'Feb', 'Mar', 'Apr', 'May']],
  ] as const)('only shows valid months for range endpoint %i', (endpoint, expectedMonths) => {
    const validRange: [Dayjs.Dayjs, Dayjs.Dayjs] = [Dayjs('2017-09-02'), Dayjs('2018-05-18')];
    const { container } = render(
      <Calendar validRange={validRange} defaultValue={validRange[endpoint]} />,
    );
    openSelect(container, '.sue-picker-calendar-month-select');
    const labels = Array.from(findSelectItem(container), (option) => option.textContent);
    expect(labels).toEqual(expectedMonths);
  });

  it('getDateRange should returns a disabledDate function', () => {
    const validRange: [Dayjs.Dayjs, Dayjs.Dayjs] = [Dayjs('2018-02-02'), Dayjs('2018-05-18')];
    render(<Calendar validRange={validRange} defaultValue={Dayjs('2018-02-02')} />);
    expect(ref.calendarProps?.disabledDate?.(Dayjs('2018-06-02'), {} as any)).toBe(true);
    expect(ref.calendarProps?.disabledDate?.(Dayjs('2018-04-02'), {} as any)).toBe(false);
  });

  it('validRange should work with disabledDate function', () => {
    const validRange: [Dayjs.Dayjs, Dayjs.Dayjs] = [Dayjs('2018-02-02'), Dayjs('2018-05-18')];
    render(
      <Calendar
        validRange={validRange}
        disabledDate={(data) => data.isSame(Dayjs('2018-02-03'))}
      />,
    );

    expect(ref.calendarProps?.disabledDate?.(Dayjs('2018-02-01'), {} as any)).toBe(true);
    expect(ref.calendarProps?.disabledDate?.(Dayjs('2018-02-02'), {} as any)).toBe(false);
    expect(ref.calendarProps?.disabledDate?.(Dayjs('2018-02-03'), {} as any)).toBe(true);
    expect(ref.calendarProps?.disabledDate?.(Dayjs('2018-02-04'), {} as any)).toBe(false);
    expect(ref.calendarProps?.disabledDate?.(Dayjs('2018-06-01'), {} as any)).toBe(true);
  });

  it('Calendar MonthSelect should display correct label', () => {
    const validRange: [Dayjs.Dayjs, Dayjs.Dayjs] = [Dayjs('2018-02-02'), Dayjs('2019-06-1')];
    const wrapper = render(<Calendar validRange={validRange} defaultValue={Dayjs('2019-01-01')} />);
    expect(wrapper.container.children[0]).toMatchSnapshot();
  });

  it('Calendar should change mode by prop', () => {
    const monthMode = 'month';
    const yearMode = 'year';
    const wrapper = render(<Calendar />);
    expect(ref.calendarHeaderProps?.mode).toBe(monthMode);
    wrapper.rerender(<Calendar mode={yearMode} />);
    expect(ref.calendarHeaderProps?.mode).toBe(yearMode);
  });

  it('Calendar should switch mode', () => {
    const monthMode = 'month';
    const yearMode = 'year';
    const onPanelChangeStub = jest.fn();
    const wrapper = render(<Calendar mode={yearMode} onPanelChange={onPanelChangeStub} />);
    expect(ref.calendarHeaderProps?.mode).toBe(yearMode);
    wrapper.rerender(<Calendar mode={monthMode} onPanelChange={onPanelChangeStub} />);
    expect(ref.calendarHeaderProps?.mode).toBe(monthMode);
    expect(onPanelChangeStub).toHaveBeenCalledTimes(0);
  });

  it('Calendar should support locale', () => {
    MockDate.set(Dayjs('2018-10-19').valueOf());

    const wrapper = render(<Calendar locale={zhCN} />);
    expect(wrapper.container.children[0]).toMatchSnapshot();
    MockDate.reset();
  });

  it('Calendar locale support should override ConfigProvider locale', () => {
    MockDate.set(Dayjs('2018-10-19').valueOf());

    const wrapper = render(
      <ConfigProvider locale={enUS}>
        <Calendar locale={zhCN} />
      </ConfigProvider>,
    );
    expect(wrapper.container.querySelector('.sue-picker-content thead')?.textContent).toBe(
      '一二三四五六日',
    );
    MockDate.reset();
  });

  describe('onPanelChange', () => {
    it('trigger when click last month of date', () => {
      const onPanelChange = jest.fn();
      const date = Dayjs('1990-09-03');
      const wrapper = render(<Calendar onPanelChange={onPanelChange} value={date} />);

      fireEvent.click(Array.from(wrapper.container.querySelectorAll('.sue-picker-cell'))[0]!);

      expect(onPanelChange).toHaveBeenCalled();
      expect(onPanelChange.mock.calls[0][0].month()).toBe(date.month() - 1);
    });

    it('not trigger when in same month', () => {
      const onPanelChange = jest.fn();
      const date = Dayjs('1990-09-03');
      const wrapper = render(<Calendar onPanelChange={onPanelChange} value={date} />);

      fireEvent.click(Array.from(wrapper.container.querySelectorAll('.sue-picker-cell'))[10]!);

      expect(onPanelChange).not.toHaveBeenCalled();
    });
  });

  it('switch should work correctly without prop mode', async () => {
    const onPanelChange = jest.fn();
    const date = Dayjs(new Date(Date.UTC(2017, 7, 9, 8)));
    const wrapper = render(<Calendar onPanelChange={onPanelChange} value={date} />);

    expect(ref.calendarHeaderProps?.mode).toBe('month');
    expect(wrapper.container.querySelectorAll('.sue-picker-date-panel').length).toBe(1);
    expect(wrapper.container.querySelectorAll('.sue-picker-month-panel').length).toBe(0);
    fireEvent.click(wrapper.container.querySelector('.sue-radio-button-input[value="year"]')!);
    expect(wrapper.container.querySelectorAll('.sue-picker-date-panel').length).toBe(0);
    expect(wrapper.container.querySelectorAll('.sue-picker-month-panel').length).toBe(1);

    expect(onPanelChange).toHaveBeenCalled();
    expect(onPanelChange.mock.calls[0][1]).toBe('year');
  });

  const createWrapper = (
    start: Dayjs.Dayjs,
    end: Dayjs.Dayjs,
    value: Dayjs.Dayjs,
    onValueChange: (v: Dayjs.Dayjs) => void,
  ) => {
    const wrapper = render(
      // @ts-ignore
      <Header
        prefixCls="sue-picker-calendar"
        generateConfig={dayjsGenerateConfig}
        onChange={onValueChange}
        value={value}
        validRange={[start, end]}
        locale={{ year: '年' } as Locale}
      />,
    );
    openSelect(wrapper.container, '.sue-picker-calendar-year-select');
    clickSelectItem(wrapper.container);
  };

  it('if value.month > end.month, set value.month to end.month', () => {
    const value = Dayjs('1990-01-03');
    const start = Dayjs('2019-04-01');
    const end = Dayjs('2019-11-01');
    const onValueChange = jest.fn();
    createWrapper(start, end, value, onValueChange);
    expect(onValueChange).toHaveBeenCalledWith(value.year(2019).month(3), 'year');
  });

  it('if start.month > value.month, set value.month to start.month', () => {
    const value = Dayjs('1990-01-03');
    const start = Dayjs('2019-11-01');
    const end = Dayjs('2019-03-01');
    const onValueChange = jest.fn();
    createWrapper(start, end, value, onValueChange);
    expect(onValueChange).toHaveBeenCalledWith(value.year(2019).month(10), 'year');
  });

  it('if change year and month > end month, set value.month to end.month', () => {
    const value = Dayjs('2018-11-03');
    const start = Dayjs('2017-01-01');
    const end = Dayjs('2019-03-01');
    const onValueChange = jest.fn();
    const { container } = render(
      <Header
        prefixCls="sue-picker-calendar"
        generateConfig={dayjsGenerateConfig}
        onChange={onValueChange}
        value={value}
        validRange={[start, end]}
        // @ts-ignore
        locale={{ year: '年' }}
      />,
    );
    openSelect(container, '.sue-picker-calendar-year-select');
    const endYearOption = Array.from(findSelectItem(container)).find(
      (option) => option.textContent === '2019年',
    );
    expect(endYearOption).toBeInTheDocument();
    fireEvent.click(endYearOption!);
    expect(onValueChange).toHaveBeenCalledWith(value.year(2019).month(2), 'year');
  });

  it('onMonthChange should work correctly', () => {
    const start = Dayjs('2018-11-01');
    const end = Dayjs('2019-03-01');
    const value = Dayjs('2018-12-03');
    const onValueChange = jest.fn();
    const wrapper = render(
      <Header
        prefixCls="sue-picker-calendar"
        generateConfig={dayjsGenerateConfig}
        onChange={onValueChange}
        value={value}
        validRange={[start, end]}
        // @ts-ignore
        locale={{ year: '年', locale: 'zh_CN' }}
        mode="month"
      />,
    );
    openSelect(wrapper.container, '.sue-picker-calendar-month-select');
    clickSelectItem(wrapper.container);
    expect(onValueChange).toHaveBeenCalledWith(value.month(10), 'month');
  });

  it('onTypeChange should work correctly', () => {
    const onTypeChange = jest.fn();
    const value = Dayjs('2018-12-03');
    const wrapper = render(
      <Header<Dayjs.Dayjs>
        prefixCls="sue-picker-calendar"
        generateConfig={dayjsGenerateConfig}
        onModeChange={onTypeChange}
        locale={{ year: '年', month: '月', locale: 'zh_CN' } as any}
        value={value}
        // @ts-ignore
        type="date"
      />,
    );
    fireEvent.click(Array.from(wrapper.container.querySelectorAll(`.sue-radio-button-input`))[1]!);
    expect(onTypeChange).toHaveBeenCalledWith('year');
  });

  it('headerRender should work correctly', () => {
    const onMonthChange = jest.fn();
    const onYearChange = jest.fn();
    const onTypeChange = jest.fn();

    // Year
    const headerRender = jest.fn(({ value }) => {
      const year = value.year();
      const options: DefaultOptionType[] = [];
      for (let i = year - 100; i < year + 100; i += 1) {
        options.push({ label: i, value: i });
      }
      return (
        <Select
          size="small"
          popupMatchSelectWidth={false}
          className="my-year-select"
          onChange={onYearChange}
          value={String(year)}
          options={options}
        />
      );
    });
    const uiWithYear = <Calendar fullscreen={false} headerRender={headerRender} />;
    const wrapperWithYear = render(uiWithYear);

    openSelect(wrapperWithYear.container, '.sue-select');
    wrapperWithYear.rerender(uiWithYear);

    const elements = Array.from(findSelectItem(wrapperWithYear.container));
    const lastIndex = elements.length - 1;
    fireEvent.click(elements[lastIndex]);

    expect(onYearChange).toHaveBeenCalled();

    // Month
    const headerRenderWithMonth = jest.fn(({ value }) => {
      const start = 0;
      const end = 12;
      const months: string[] = [];
      const monthOptions: DefaultOptionType[] = [];
      const current = value.clone();
      const localeData = value.localeData();
      for (let i = 0; i < 12; i += 1) {
        current.month(i);
        months.push(localeData.monthsShort(current));
      }
      for (let index = start; index < end; index += 1) {
        monthOptions.push({ label: months[index], value: index });
      }
      const month = value.month();
      return (
        <Select
          size="small"
          popupMatchSelectWidth={false}
          className="my-month-select"
          onChange={onMonthChange}
          value={String(month)}
          options={monthOptions}
        />
      );
    });
    const uiWithMonth = <Calendar fullscreen={false} headerRender={headerRenderWithMonth} />;
    const wrapperWithMonth = render(uiWithMonth);
    openSelect(wrapperWithMonth.container, '.sue-select');
    wrapperWithMonth.rerender(uiWithMonth);

    const monthElements = Array.from(findSelectItem(wrapperWithMonth.container));
    const lastIdx = monthElements.length - 1;
    fireEvent.click(monthElements[lastIdx]);

    expect(onMonthChange).toHaveBeenCalled();

    // Type
    const headerRenderWithTypeChange = jest.fn(({ type }) => (
      <Group size="small" onChange={onTypeChange} value={type}>
        <Button value="month">Month</Button>
        <Button value="year">Year</Button>
      </Group>
    ));

    const wrapperWithTypeChange = render(
      <Calendar fullscreen={false} headerRender={headerRenderWithTypeChange} />,
    );

    const _elements = Array.from(
      wrapperWithTypeChange.container.querySelectorAll<HTMLElement>('.sue-radio-button-input'),
    );
    const _lastIndex = _elements.length - 1;
    fireEvent.click(_elements[_lastIndex]);

    expect(onTypeChange).toHaveBeenCalled();
  });

  it('dateFullCellRender', () => {
    const { container } = render(
      <Calendar fullCellRender={() => <div className="light">Bamboo</div>} />,
    );
    expect(container.querySelectorAll('.light')[0].innerHTML).toBe('Bamboo');
  });

  it('monthFullCellRender', () => {
    const { container } = render(
      <Calendar mode="year" fullCellRender={() => <div className="bamboo">Light</div>} />,
    );
    expect(container.querySelectorAll('.bamboo')[0].innerHTML).toBe('Light');
  });

  it('fullCellRender in date', () => {
    const { container } = render(
      <Calendar fullCellRender={() => <div className="light">Bamboo</div>} />,
    );
    expect(container.querySelectorAll('.light')[0].innerHTML).toBe('Bamboo');
  });

  it('fullCellRender in month', () => {
    const { container } = render(
      <Calendar mode="year" fullCellRender={() => <div className="bamboo">Light</div>} />,
    );
    expect(container.querySelectorAll('.bamboo')[0].innerHTML).toBe('Light');
  });

  it('when fullscreen is false, the element returned by dateFullCellRender should be interactive', () => {
    const onClick = jest.fn();
    const { container } = render(
      <Calendar
        fullscreen={false}
        fullCellRender={() => (
          <div className="bamboo" onClick={onClick}>
            Light
          </div>
        )}
      />,
    );
    fireEvent.click(container.querySelectorAll('.bamboo')[0]);
    expect(onClick).toHaveBeenCalled();
  });

  it('cellRender for date and month views', () => {
    const { container } = render(
      <Calendar
        cellRender={(_date, info) =>
          info.type === 'date' ? (
            <div className="bamboo">Light</div>
          ) : (
            <div className="bar">Bar</div>
          )
        }
      />,
    );

    expect(container.querySelector('.bamboo')).toBeTruthy();

    fireEvent.click(Array.from(container.querySelectorAll(`.sue-radio-button-input`))[1]!);
    expect(container.querySelector('.bar')).toBeTruthy();
  });

  it('fullCellRender for date and month views', () => {
    const { container } = render(
      <Calendar
        fullCellRender={(_date, info) =>
          info.type === 'date' ? (
            <div className="bamboo">Light</div>
          ) : (
            <div className="bar">Bar</div>
          )
        }
      />,
    );
    expect(container.querySelector('.bamboo')).toBeTruthy();
    fireEvent.click(Array.from(container.querySelectorAll(`.sue-radio-button-input`))[1]!);
    expect(container.querySelector('.bar')).toBeTruthy();
  });

  it('support Calendar.generateCalendar', () => {
    jest.useFakeTimers().setSystemTime(new Date('2000-01-01').getTime());

    const MyCalendar = Calendar.generateCalendar(dayjsGenerateConfig);
    const { container } = render(<MyCalendar />);
    expect(container.firstChild).toMatchSnapshot();

    jest.useRealTimers();
  });
  it('support classNames and styles', () => {
    const customClassNames = {
      root: 'custom-root',
      header: 'custom-header',
      body: 'custom-body',
      content: 'custom-content',
      item: 'custom-item',
    };
    const customStyles = {
      root: { backgroundColor: 'rgba(0, 123, 255, 0.8)' },
      header: { backgroundColor: 'rgba(83, 99, 116, 0.8)' },
      body: { backgroundColor: 'rgba(21, 83, 41, 0.8)' },
      content: { backgroundColor: 'rgba(255, 149, 0, 0.8)' },
      item: { backgroundColor: 'rgba(255, 81, 0, 0.8)' },
    };
    const { container } = render(<Calendar styles={customStyles} classNames={customClassNames} />);
    const root = container.querySelector('.sue-picker-calendar');
    const header = container.querySelector('.sue-picker-calendar-header');
    const item = container.querySelector('.sue-picker-cell');
    const body = container.querySelector('.sue-picker-body');
    const content = container.querySelector('.sue-picker-content');
    expect(root).toHaveStyle(customStyles.root);
    expect(header).toHaveStyle(customStyles.header);
    expect(body).toHaveStyle(customStyles.body);
    expect(content).toHaveStyle(customStyles.content);
    expect(item).toHaveStyle(customStyles.item);
    expect(root).toHaveClass(customClassNames.root);
    expect(header).toHaveClass(customClassNames.header);
    expect(body).toHaveClass(customClassNames.body);
    expect(content).toHaveClass(customClassNames.content);
    expect(item).toHaveClass(customClassNames.item);
  });

  it('should support deep merge locale with partial fields', () => {
    MockDate.set(Dayjs('2018-10-19').valueOf());

    const { container } = render(
      <Calendar
        locale={{ lang: { shortWeekDays: ['一', '二', '三', '四', '五', '六', '日'] } } as any}
      />,
    );

    expect(container.querySelector('.sue-picker-content thead')).toHaveTextContent(
      '一二三四五六日',
    );

    expect(container.querySelector('.sue-radio-group .sue-radio-button-label')).toHaveTextContent(
      'Month',
    );

    MockDate.reset();
  });
});
