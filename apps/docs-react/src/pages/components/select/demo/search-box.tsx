import React, { useState } from 'react';
import { Select } from '@sue/design-web-react';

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

  const params = new URLSearchParams({ code: 'utf-8', q: val });

  const fake = () => {
    fetch(`https://suggest.taobao.com/sug?${params.toString()}`)
      .then((response) => response.json())
      .then(({ result }) => {
        if (currentValue === val) {
          const options = (result as string[][]).map((item) => ({
            value: item[0],
            label: item[0],
          }));
          callback(options);
        }
      });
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
