---
category: Components
group: Navigation
title: Pagination
description: A long list can be divided into several pages, and only one page will be loaded at a time.
---

## When To Use

- When it will take a long time to load/render all items.
- If you want to browse the data by navigating through pages.

## Examples


<demo src="./demo/basic.tsx">Basic</demo>
<demo src="./demo/align.tsx" version="5.19.0">Align</demo>
<demo src="./demo/more.tsx">More</demo>
<demo src="./demo/changer.tsx">Changer</demo>
<demo src="./demo/jump.tsx">Jumper</demo>
<demo src="./demo/mini.tsx">Size</demo>
<demo src="./demo/simple.tsx">Simple mode</demo>
<demo src="./demo/controlled.tsx">Controlled</demo>
<demo src="./demo/total.tsx">Total number</demo>
<demo src="./demo/all.tsx">Show All</demo>
<demo src="./demo/itemRender.tsx">Prev and next</demo>
<demo src="./demo/wireframe.tsx" debug>Wireframe</demo>
<demo src="./demo/component-token.tsx" debug>component Token</demo>
<demo src="./demo/variant-debug.tsx" debug>Variant Debug</demo>
<demo src="./demo/style-class.tsx" version="6.0.0">Custom semantic dom styling</demo>

## API

Common props ref：[Common props](/docs/react/common-props)

```jsx
<Pagination onChange={onChange} total={50} />
```

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider#component-config) |
| --- | --- | --- | --- | --- | --- |
| align | Align | start \| center \| end | - | 5.19.0 | × |
| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), string> | - |  | 6.0.0 |
| current | Current page number | number | - |  | × |
| defaultCurrent | Default initial page number | number | 1 |  | × |
| defaultPageSize | Default number of data items per page | number | 10 |  | × |
| disabled | Disable pagination | boolean | - |  | × |
| hideOnSinglePage | Whether to hide pager on single page | boolean | false |  | × |
| itemRender | To customize item's innerHTML | (page, type: 'page' \| 'prev' \| 'next', originalElement) => React.ReactNode | - |  | × |
| pageSize | Number of data items per page | number | - |  | × |
| pageSizeOptions | Specify the sizeChanger options | number\[] | \[`10`, `20`, `50`, `100`] |  | × |
| responsive | If `size` is not specified, `Pagination` would resize according to the width of the window | boolean | - |  | × |
| showLessItems | Show less page items | boolean | false |  | × |
| showQuickJumper | Determine whether you can jump to pages directly | boolean \| { goButton: ReactNode } | false |  | × |
| showSizeChanger | Determine whether to show `pageSize` select | boolean \| [SelectProps](/components/select#api) | - | SelectProps: 5.21.0 | 4.21.0, SelectProps: 5.21.0 |
| showTitle | Show page item's title | boolean | true |  | × |
| showTotal | To display the total number and range | function(total, range) | - |  | × |
| simple | Whether to use simple mode | boolean \| { readOnly?: boolean } | - |  | × |
| size | Component size | `large` \| `medium` \| `small` | `medium` |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  | 6.0.0 |
| total | Total number of data items | number | 0 |  | × |
| totalBoundaryShowSizeChanger | When `total` larger than it, `showSizeChanger` will be true | number | 50 |  | 6.2.0 |
| onChange | Called when the page number or `pageSize` is changed, and it takes the resulting page number and pageSize as its arguments | function(page, pageSize) | - |  | × |
| onShowSizeChange | Called when `pageSize` is changed | function(current, size) | - |  | × |

## Semantic DOM

<demo src="./demo/_semantic.tsx" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Pagination"></ComponentTokenTable>
