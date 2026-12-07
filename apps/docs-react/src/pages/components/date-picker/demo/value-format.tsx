import React, { useState } from 'react';
import { DatePicker, Space } from '@w-sue/design-web-react';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;
const format = 'YYYY-MM-DD';

/**
 * React DatePicker has no `valueFormat` prop (Vue-only).
 * Demo keeps Dayjs values and displays formatted strings beside the picker.
 */
const App: React.FC = () => {
  const [singleValue, setSingleValue] = useState<Dayjs | null>(dayjs('2026-02-12'));
  const [rangeValue, setRangeValue] = useState<[Dayjs | null, Dayjs | null] | null>([
    dayjs('2026-02-01'),
    dayjs('2026-02-12'),
  ]);

  return (
    <Space vertical size={12}>
      <Space>
        <DatePicker
          value={singleValue}
          onChange={setSingleValue}
          format={format}
          allowClear
        />
        <span>value: {singleValue ? singleValue.format(format) : 'null'}</span>
      </Space>

      <Space>
        <RangePicker
          value={rangeValue}
          onChange={setRangeValue}
          format={format}
          allowClear
        />
        <span>
          value:{' '}
          {rangeValue
            ? `${rangeValue[0]?.format(format) ?? 'null'} ~ ${rangeValue[1]?.format(format) ?? 'null'}`
            : 'null'}
        </span>
      </Space>
    </Space>
  );
};

export default App;
