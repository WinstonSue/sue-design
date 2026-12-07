import React, { useState } from 'react';
import { Space, TimePicker } from '@w-sue/design-web-react';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const format = 'HH:mm:ss';

/**
 * React TimePicker has no `valueFormat` prop (Vue-only).
 * Demo keeps Dayjs values and displays formatted strings beside the picker.
 */
const App: React.FC = () => {
  const [singleValue, setSingleValue] = useState<Dayjs | null>(dayjs('12:08:23', format));
  const [rangeValue, setRangeValue] = useState<[Dayjs | null, Dayjs | null] | null>([
    dayjs('09:30:00', format),
    dayjs('18:00:00', format),
  ]);

  return (
    <Space vertical size={12}>
      <Space>
        <TimePicker
          value={singleValue}
          onChange={setSingleValue}
          format={format}
          allowClear
        />
        <span>value: {singleValue ? singleValue.format(format) : 'null'}</span>
      </Space>

      <Space>
        <TimePicker.RangePicker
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
