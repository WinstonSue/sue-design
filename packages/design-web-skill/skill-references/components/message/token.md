# message Token

Use these variables through `theme.components.Message`. This document lists definitions only and does not include values.

```vue
<yc-config-provider
  :theme="{
    token: {
      // Global token configuration
    },
    components: {
      Message: {
        // Token name: value
      },
    },
  }"
>
  ...
</yc-config-provider>
```

## Token List

| Token | Type | Description |
| --- | --- | --- |
| `zIndexPopup` | `number` | z-index of Message |
| `contentBg` | `string` | Background color of Message |
| `contentPadding` | `CSSProperties` | Padding of Message |
