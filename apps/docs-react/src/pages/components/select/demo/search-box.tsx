import React, { useState } from 'react';
import { Select } from '@w-sue/design-web-react';

interface OptionItem {
  value: string;
  label: string;
}

let timeout: ReturnType<typeof setTimeout> | null = null;
let currentValue = '';

function fetchData(val: string, callback: (data: OptionItem[]) => void) {
  if (timeout) {
    clearTimeout(timeout);
    timeout = null;
  }
  currentValue = val;

  const fake = () => {
    if (currentValue !== val) {
      return;
    }
    callback(
      Array.from({ length: 5 }, (_, index) => {
        const label = `${val} option ${index + 1}`;
        return { value: label, label };
      }),
    );
  };

  if (val) {
    timeout = setTimeout(fake, 300);
  } else {
    callback([]);
  }
}

const App: React.FC = () => {
  const [data, setData] = useState<OptionItem[]>([]);
  const [value, setValue] = useState<string>();

  const handleSearch = (val: string) => {
    fetchData(val, setData);
  };

  return (
    <Select
      showSearch={{
        filterOption: false,
        onSearch: handleSearch,
      }}
      value={value}
      placeholder="input search text"
      style={{ width: 200 }}
      defaultActiveFirstOption={false}
      suffixIcon={null}
      notFoundContent={null}
      onChange={setValue}
      options={data}
    />
  );
};

export default App;
