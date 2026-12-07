import React, { useMemo, useRef, useState } from 'react';
import { Avatar, Select, Spin } from '@w-sue/design-web-react';
import debounce from 'lodash/debounce';

interface UserValue {
  label: string;
  value: string;
  avatar?: string;
}

const MOCK_USERS: UserValue[] = [
  { label: 'Alice', value: '1', avatar: '/demo/avatar.svg' },
  { label: 'Bob', value: '2', avatar: '/demo/avatar-2.svg' },
  { label: 'Carol', value: '3', avatar: '/demo/avatar-3.svg' },
  { label: 'David', value: '4', avatar: '/demo/avatar.svg' },
  { label: 'Ellen', value: '5', avatar: '/demo/avatar-2.svg' },
];

async function fetchUserList(username: string): Promise<UserValue[]> {
  const keyword = username.toLowerCase();
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(
        MOCK_USERS.filter(
          (user) => user.label.toLowerCase().includes(keyword) || user.value.includes(keyword),
        ),
      );
    }, 240);
  });
}

const App: React.FC = () => {
  const [value, setValue] = useState<UserValue[]>([]);
  const [options, setOptions] = useState<UserValue[]>([]);
  const [fetching, setFetching] = useState(false);
  const fetchRef = useRef(0);

  const debounceFetcher = useMemo(() => {
    const loadOptions = (val: string) => {
      fetchRef.current += 1;
      const fetchId = fetchRef.current;
      setOptions([]);
      setFetching(true);

      fetchUserList(val).then((newOptions) => {
        if (fetchId !== fetchRef.current) {
          return;
        }
        setOptions(newOptions);
        setFetching(false);
      });
    };

    return debounce(loadOptions, 300);
  }, []);

  return (
    <Select
      mode="multiple"
      labelInValue
      value={value}
      onChange={setValue}
      showSearch={{
        filterOption: false,
        onSearch: debounceFetcher,
      }}
      placeholder="Select users"
      style={{ width: '100%' }}
      options={options}
      notFoundContent={fetching ? <Spin size="small" /> : 'No results found'}
      optionRender={(option) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {option.data.avatar ? (
            <Avatar src={option.data.avatar} style={{ marginRight: 8 }} />
          ) : null}
          {option.data.label}
        </div>
      )}
    />
  );
};

export default App;
