import React from 'react';
import { Flex } from '@sue/design-web-react';
import { createStyles } from 'antd-style';

/**
 * React Flex has no `container` prop (Vue-only).
 * This demo mirrors the fixed / fill / full visual layout with flex styles.
 */
const useStyles = createStyles(() => ({
  shell: {
    height: 96,
    padding: 8,
    border: '1px solid #d9d9d9',
  },
  outer: {
    width: '100%',
    height: 96,
    padding: 8,
    border: '1px dashed #91caff',
  },
  panel: {
    padding: 12,
    border: '1px solid #91caff',
    borderRadius: 6,
    background: '#e6f4ff',
  },
  fixed: {
    width: 120,
    flex: '0 0 auto',
    background: '#fff7e6',
    borderColor: '#ffd591',
  },
  fill: {
    flex: '1 1 auto',
    background: '#e6f4ff',
  },
  full: {
    width: '100%',
    height: '100%',
    background: '#f6ffed',
    borderColor: '#b7eb8f',
  },
}));

const App: React.FC = () => {
  const { styles } = useStyles();

  return (
    <Flex vertical gap="medium">
      <Flex gap="medium" className={styles.shell}>
        <Flex
          align="center"
          justify="center"
          className={`${styles.panel} ${styles.fixed}`}
        >
          fixed
        </Flex>
        <Flex
          align="center"
          justify="center"
          className={`${styles.panel} ${styles.fill}`}
        >
          fill
        </Flex>
      </Flex>

      <div className={styles.outer}>
        <Flex align="center" justify="center" className={`${styles.panel} ${styles.full}`}>
          full
        </Flex>
      </div>
    </Flex>
  );
};

export default App;
