# Three ways to trigger

## Description (en-US)

Mouse to click, focus and move in.

## Source

```vue
<template>
  <yc-space wrap>
    <yc-popover title="Title" trigger="hover">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <yc-button>Hover me</yc-button>
    </yc-popover>
    <yc-popover title="Title" trigger="focus">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <yc-button>Focus me</yc-button>
    </yc-popover>
    <yc-popover title="Title" trigger="click">
      <template #content>
        <div>
          <p>Content</p>
          <p>Content</p>
        </div>
      </template>
      <yc-button>Click me</yc-button>
    </yc-popover>
  </yc-space>
</template>
```
