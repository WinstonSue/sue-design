# Asynchronous loading

## Source

```tsx
import React, { useCallback, useRef, useState } from 'react';
import { Mentions } from '@sue/design-web-react';
import { createStyles } from 'antd-style';
import debounce from 'lodash/debounce';

const useStyles = createStyles((props) => {
  const { css, cssVar } = props;
  return {
    optionItem: css`
      position: relative;
    `,
    avatarImage: css`
      width: 20px;
      height: 20px;
      margin-inline-end: ${cssVar.marginXS};
    `,
  };
});

const MOCK_USERS = [
  { login: 'alice', avatar_url: '/demo/avatar.svg' },
  { login: 'bob', avatar_url: '/demo/avatar-2.svg' },
  { login: 'carol', avatar_url: '/demo/avatar-3.svg' },
  { login: 'david', avatar_url: '/demo/avatar.svg' },
  { login: 'ellen', avatar_url: '/demo/avatar-2.svg' },
];

const searchUsers = (key: string) =>
  new Promise<{ login: string; avatar_url: string }[]>((resolve) => {
    window.setTimeout(() => {
      const keyword = key.toLowerCase();
      resolve(MOCK_USERS.filter((user) => user.login.includes(keyword)));
    }, 240);
  });

const App: React.FC = () => {
  const { styles } = useStyles();

  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<{ login: string; avatar_url: string }[]>([]);
  const ref = useRef<string>(null);

  const loadUsers = (key: string) => {
    if (!key) {
      setUsers([]);
      return;
    }

    searchUsers(key).then((items) => {
      if (ref.current !== key) {
        return;
      }
      setLoading(false);
      setUsers(items);
    });
  };

  const debounceLoadUsers = useCallback(debounce(loadUsers, 800), []);

  const onSearch = (search: string) => {
    console.log('Search:', search);
    ref.current = search;
    setLoading(!!search);
    setUsers([]);

    debounceLoadUsers(search);
  };

  return (
    <Mentions
      style={{ width: '100%' }}
      loading={loading}
      onSearch={onSearch}
      options={users.map(({ login, avatar_url: avatar }) => ({
        key: login,
        value: login,
        className: styles.optionItem,
        label: (
          <>
            <img
              className={styles.avatarImage}
              draggable={false}
              src={avatar}
              title={login}
              alt={login}
            />
            <span>{login}</span>
          </>
        ),
      }))}
    />
  );
};

export default App;
```
