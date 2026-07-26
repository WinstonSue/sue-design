import React, { useMemo, useRef, useState } from 'react';
import { Avatar, Select, Spin } from '@sue/design-web-react';
import debounce from 'lodash/debounce';

interface UserValue {
  label: string;
  value: string;
  avatar?: string;
}

async function fetchUserList(username: string): Promise<UserValue[]> {
  console.log('fetching user', username);
  return fetch(`https://660d2bd96ddfa2943b33731c.mockapi.io/api/users/?search=${username}`)
    .then((res) => res.json())
    .then((res) => {
      const results = Array.isArray(res) ? res : [];
      return results.map((user: { name: string; id: string; avatar: string }) => ({
        label: user.name,
        value: user.id,
        avatar: user.avatar,
      }));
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
