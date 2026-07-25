---
category: Components
group: Data Entry
title: Mentions
description: Used to mention someone or something in an input.
---

## When To Use

When you need to mention someone or something.

## Examples


<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/size.tsx" version="6.0.0">Size</demo>
<demo src="./demo/variant.tsx">Variants</demo>
<demo src="./demo/async.tsx">Asynchronous loading</demo>
<demo src="./demo/form.tsx">With Form</demo>
<demo src="./demo/prefix.tsx">Customize Trigger Token</demo>
<demo src="./demo/readonly.tsx">disabled or readOnly</demo>
<demo src="./demo/placement.tsx">Placement</demo>
<demo src="./demo/allowClear.tsx">With clear icon</demo>
<demo src="./demo/autoSize.tsx">autoSize</demo>
<demo src="./demo/autosize-textarea-debug.tsx" debug>debug autoSize</demo>
<demo src="./demo/status.tsx">Status</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/render-panel.tsx" debug>_InternalPanelDoNotUseOrYouWillBeFired</demo>
<demo src="./demo/component-token.tsx" debug>Component Token</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

### Mention

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| allowClear | Whether to show a clear icon to remove mentions content | boolean \| { clearIcon?: ReactNode, disabled?: boolean } | false | 5.13.0, disabled: 6.4.0 | 6.4.0 |
| autoSize | Textarea height autosize feature, can be set to true \| false or an object { minRows: 2, maxRows: 6 } | boolean \| object | false |  | × |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - |  | 6.0.0 |
| defaultValue | Default value | string | - |  | × |
| filterOption | Customize filter option logic | false \| (input: string, option: OptionProps) => boolean | - |  | × |
| getPopupContainer | Set the mount HTML node for suggestions | () => HTMLElement | - |  | × |
| notFoundContent | Set mentions content when not match | ReactNode | `Not Found` |  | × |
| placement | Set popup placement | `top` \| `bottom` | `bottom` |  | × |
| prefix | Set trigger prefix keyword | string \| string\[] | `@` |  | × |
| split | Set split string before and after selected mention | string | ` ` |  | × |
| size | The size of the input box | `large` \| `medium` \| `small` | - |  | × |
| status | Set validation status | 'error' \| 'warning' \| 'success' \| 'validating' | - | 4.19.0 | × |
| validateSearch | Customize trigger search logic | (text: string, props: MentionsProps) => void | - |  | × |
| value | Set value of mentions | string | - |  | × |
| variant | Variants of Input | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | 5.13.0 \| `underlined`: 5.24.0 | 5.19.0 |
| onBlur | Trigger when mentions lose focus | () => void | - |  | × |
| onChange | Trigger when value changed | (text: string) => void | - |  | × |
| onClear | Callback when click the clear button | () => void | - | 5.20.0 | × |
| onFocus | Trigger when mentions get focus | () => void | - |  | × |
| onResize | The callback function that is triggered when textarea resize | function({ width, height }) | - |  | × |
| onSearch | Trigger when prefix hit | (text: string, prefix: string) => void | - |  | × |
| onSelect | Trigger when user select the option | (option: OptionProps, prefix: string) => void | - |  | × |
| onPopupScroll | Trigger when mentions scroll | (e: Event) => void | - | 5.23.0 | × |
| options | Option Configuration | [Options](#option) | \[] | 5.1.0 | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 6.0.0 |

### Mention methods

| Name    | Description  |
| ------- | ------------ |
| blur()  | Remove focus |
| focus() | Get focus    |

### Option


| Property | Description | Type | Default |
| --- | --- | --- | --- |
| value | Value inserted when selected | string | - |
| label | Title of the option | React.ReactNode | - |
| key | The key value of the option | string | - |
| disabled | Optional | boolean | - |
| className | className | string | - |
| style | The style of the option | React.CSSProperties | - |

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Mentions"></ComponentTokenTable>
