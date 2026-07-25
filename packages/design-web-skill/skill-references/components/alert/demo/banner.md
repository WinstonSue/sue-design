# Banner

## Description (en-US)

Display Alert as a banner at top of page.

## Source

```vue
<template>
  <yc-alert title="Warning text" banner />
  <br>
  <yc-alert
    title="Very long warning text warning text text text text text text text"
    banner
    closable
  />
  <br>
  <yc-alert :show-icon="false" title="Warning text without icon" banner />
  <br>
  <yc-alert type="error" title="Error text" banner />
</template>
```
