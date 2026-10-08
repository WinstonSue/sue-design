# Ellipsis

## Source

```tsx
import React, { useState } from 'react';
import { EditableParagraph, EditableText, Switch } from '@sue/design-web-react';

const App: React.FC = () => {
  const [ellipsis, setEllipsis] = useState(true);

  return (
    <>
      <Switch checked={ellipsis} onChange={setEllipsis} />

      <EditableParagraph ellipsis={ellipsis}>
        Sue Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design.
      </EditableParagraph>

      <EditableParagraph
        ellipsis={ellipsis ? { rows: 2, expandable: true, symbol: 'more' } : false}
      >
        Sue Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design. Ant
        Design, a design language for background applications, is refined by Sue Design.
      </EditableParagraph>

      <EditableText
        style={ellipsis ? { width: 200 } : undefined}
        ellipsis={ellipsis ? { tooltip: 'I am ellipsis now!' } : false}
      >
        Sue Design, a design language for background applications, is refined by Sue Design.
      </EditableText>

      <EditableText
        code
        style={ellipsis ? { width: 200 } : undefined}
        ellipsis={ellipsis ? { tooltip: 'I am ellipsis now!' } : false}
      >
        Sue Design, a design language for background applications, is refined by Sue Design.
      </EditableText>
    </>
  );
};

export default App;
```
