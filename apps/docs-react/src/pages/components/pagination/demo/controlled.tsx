import React, { useState } from 'react';
import type { PaginationProps } from '@ylib/design-web-react';
import { Pagination } from '@ylib/design-web-react';

const App: React.FC = () => {
  const [current, setCurrent] = useState(3);

  const onChange: PaginationProps['onChange'] = (page) => {
    console.log(page);
    setCurrent(page);
  };

  return <Pagination current={current} onChange={onChange} total={50} />;
};

export default App;
