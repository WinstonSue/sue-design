import React from 'react'
import { Button, ButtonLoading, Flex, message } from '@ylib/design-web-react'

const App: React.FC = () => (
  <Flex gap="small">
    <ButtonLoading
      type="primary"
      onClick={() =>
        new Promise<void>((resolve) => {
          setTimeout(() => {
            message.success('done')
            resolve()
          }, 1000)
        })
      }
    >
      Async ButtonLoading
    </ButtonLoading>
    <Button.Loading
      onClick={() =>
        new Promise<void>((resolve) => {
          setTimeout(resolve, 800)
        })
      }
    >
      Button.Loading
    </Button.Loading>
  </Flex>
)

export default App
