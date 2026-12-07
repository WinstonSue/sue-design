import React from 'react'
import { ButtonGroup, Flex, message } from '@w-sue/design-web-react'

const App: React.FC = () => (
  <Flex gap="middle" vertical>
    <ButtonGroup.Confirm
      onConfirm={() => message.success('confirmed')}
      onCancel={() => message.info('cancelled')}
    />
    <ButtonGroup.Confirm
      size="small"
      confirmText="提交"
      cancelText="返回"
      onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1000))}
    />
  </Flex>
)

export default App
