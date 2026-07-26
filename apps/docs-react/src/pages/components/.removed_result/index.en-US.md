---
group: Feedback
category: Components
title: Result
description: Used to feedback the processing results of a series of operations.
---

## When To Use

Use when important operations need to inform the user to process the results and the feedback is more complicated.

## Examples


<demo src="./demo/success.tsx">Success</demo>
<demo src="./demo/info.tsx">Info</demo>
<demo src="./demo/warning.tsx">Warning</demo>
<demo src="./demo/403.tsx">403</demo>
<demo src="./demo/404.tsx">404</demo>
<demo src="./demo/500.tsx">500</demo>
<demo src="./demo/error.tsx">Error</demo>
<demo src="./demo/customIcon.tsx">Custom icon</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>
<demo src="./demo/component-token.tsx" debug>Component Token</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - | 6.0.0 | 6.0.0 |
| extra | Operating area | ReactNode | - |  | × |
| icon | Custom back icon | ReactNode | - |  | × |
| status | Result status, decide icons and colors | `success` \| `error` \| `info` \| `warning` \| `404` \| `403` \| `500` | `info` |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 6.0.0 | 6.0.0 |
| subTitle | The subTitle | ReactNode | - |  | × |
| title | The title | ReactNode | - |  | × |

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Result"></ComponentTokenTable>
