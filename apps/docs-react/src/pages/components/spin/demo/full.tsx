import React from 'react';
import { Flex, Spin, Switch } from '@w-sue/design-web-react';
import { createStyles } from 'antd-style';

/**
 * React Spin has no `full` prop (Vue-only).
 * This demo fills the parent and centers the indicator via nested height styles.
 */
const useStyles = createStyles(({ token }) => ({
  frame: {
    height: 180,
    overflow: 'hidden',
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: 6,
  },
  content: {
    boxSizing: 'border-box',
    display: 'flex',
    height: '100%',
    padding: 16,
    flexDirection: 'column',
    justifyContent: 'space-between',
    background: token.colorBgLayout,
  },
  title: {
    color: token.colorText,
    fontWeight: 600,
  },
  body: {
    color: token.colorTextSecondary,
  },
}));

const App: React.FC = () => {
  const [loading, setLoading] = React.useState(true);
  const { styles } = useStyles();

  return (
    <Flex gap="medium" vertical>
      <div className={styles.frame}>
        <Spin spinning={loading} style={{ maxHeight: '100%', height: '100%' }}>
          <div className={styles.content}>
            <div className={styles.title}>Content area</div>
            <div className={styles.body}>This block keeps 100% height inside Spin.</div>
          </div>
        </Spin>
      </div>
      <Flex align="center" gap="small">
        <span>Loading state:</span>
        <Switch checked={loading} onChange={setLoading} />
      </Flex>
    </Flex>
  );
};

export default App;
