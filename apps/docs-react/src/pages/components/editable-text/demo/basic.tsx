import React from 'react'
import { EditableParagraph, EditableText, Space } from '@ylib/design-web-react'

const App: React.FC = () => (
  <Space orientation="vertical" size="middle">
    <EditableText>EditableText — inline display text</EditableText>
    <EditableText level={3} copyable>
      Title-level EditableText
    </EditableText>
    <EditableParagraph editable>
      EditableParagraph supports multi-line edit.
    </EditableParagraph>
  </Space>
)

export default App
