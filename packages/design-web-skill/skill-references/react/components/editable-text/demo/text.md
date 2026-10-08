# Text Styles

## Source

```tsx
import React from 'react';
import { EditableText, Space } from '@sue/design-web-react';

const App: React.FC = () => (
  <Space orientation="vertical">
    <EditableText>Sue Design (default)</EditableText>
    <EditableText type="secondary">Sue Design (secondary)</EditableText>
    <EditableText type="success">Sue Design (success)</EditableText>
    <EditableText type="warning">Sue Design (warning)</EditableText>
    <EditableText type="danger">Sue Design (danger)</EditableText>
    <EditableText disabled>Sue Design (disabled)</EditableText>
    <EditableText mark>Sue Design (mark)</EditableText>
    <EditableText code>Sue Design (code)</EditableText>
    <EditableText keyboard>Sue Design (keyboard)</EditableText>
    <EditableText underline>Sue Design (underline)</EditableText>
    <EditableText delete>Sue Design (delete)</EditableText>
    <EditableText strong>Sue Design (strong)</EditableText>
    <EditableText italic>Sue Design (italic)</EditableText>
  </Space>
);

export default App;
```
