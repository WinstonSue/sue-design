# Card

## When To Use

A card can be used to display content related to a single subject. The content can consist of multiple elements of varying types and sizes.

## Examples

<demo src="./demo/basic.tsx">Basic card</demo>
<demo src="./demo/border-less.tsx" background="grey">No border</demo>
<demo src="./demo/simple.tsx">Simple card</demo>
<demo src="./demo/flexible-content.tsx">Customized content</demo>
<demo src="./demo/in-column.tsx" background="grey">Card in column</demo>
<demo src="./demo/loading.tsx">Loading card</demo>
<demo src="./demo/grid-card.tsx">Grid card</demo>
<demo src="./demo/inner.tsx">Inner card</demo>
<demo src="./demo/tabs.tsx">With tabs</demo>
<demo src="./demo/meta.tsx">Support more content configuration</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/no-body-debug.tsx" debug>Cover and actions without body</demo>
<demo src="./demo/component-token.tsx" debug>Component Token</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

```jsx
<Card title="Card title">Card content</Card>
```

### Size

When `size` is omitted, Card uses `medium` spacing.

| Size | Body padding | Header padding | Header min height |
| --- | --- | --- | --- |
| `small` | `8px 12px` | `0 12px` | `38px` |
| `medium` (default) | `12px 16px` | `0 16px` | `48px` |
| `large` | `16px 24px` | `0 24px` | `56px` |

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| actions | The action list, shows at the bottom of the Card | Array&lt;ReactNode> | - |  | × |
| activeTabKey | Current TabPane's key | string | - |  | × |
| ~~bordered~~ | Toggles rendering of the border around the card, please use `variant` instead | boolean | true |  | × |
| ~~bodyStyle~~ | Style of card body, please use `styles.body` instead | CSSProperties | - | - | × |
| variant | Variants of Card | `outlined` \| `borderless` | `outlined` | 5.24.0 | 5.24.0 |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - |  | 5.14.0 |
| cover | Card cover | ReactNode | - |  | × |
| defaultActiveTabKey | Initial active TabPane's key, if `activeTabKey` is not set | string | `The key of first tab` |  | × |
| extra | Content to render in the top-right corner of the card | ReactNode | - |  | × |
| hoverable | Lift up when hovering card | boolean | false |  | × |
| ~~headStyle~~ | Style of card head, please use `styles.header` instead | CSSProperties | - | - | × |
| loading | Shows a loading indicator while the contents of the card are being fetched | boolean | false |  | × |
| size | Size of card | `small` \| `medium` \| `large` | `medium` |  | × |
| tabBarExtraContent | Extra content in tab bar | ReactNode | - |  | × |
| tabList | List of TabPane's head | [TabItemType](/components/tabs#tabitemtype)[] | - |  | × |
| tabProps | [Tabs](/components/tabs/#tabs) | - | - |  | × |
| title | Card title | ReactNode | - |  | × |
| type | Card style type, can be set to `inner` or not set | string | - |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 5.14.0 |
| onTabChange | Callback when tab is switched | (key) => void | - |  | × |

### Card.Grid

| Property  | Description                     | Type    | Default | Version |
| --------- | ------------------------------- | ------- | ------- | ------- |
| hoverable | Lift up when hovering card grid | boolean | true    |         |

### Card.Meta

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| avatar | Avatar or icon | ReactNode | - |  | × |
| description | Description content | ReactNode | - |  | × |
| title | Title content | ReactNode | - |  | × |

## Semantic DOM

### Card

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

### Card.Meta

## Design Token

<ComponentTokenTable component="Card"></ComponentTokenTable>
