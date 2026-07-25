# Controlled ellipsis expand/collapse

## Description (en-US)

Controlled multi line text omission.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const rows = ref(2)
const expanded = ref(false)

const text = 'Antdv Next, a design language for background applications, is refined by Ant UED Team.'.repeat(20)

function handleExpand(_: MouseEvent, info: { expanded: boolean }) {
  expanded.value = info.expanded
}
</script>

<template>
  <yc-flex :gap="16" vertical>
    <yc-flex :gap="16" align="center">
      <yc-switch v-model:checked="expanded" style="flex: none;" />
      <yc-slider v-model:value="rows" :min="1" :max="20" style="flex: auto;" />
    </yc-flex>

    <yc-editable-paragraph
      :ellipsis="{
        rows,
        expandable: 'collapsible',
        expanded,
        onExpand: handleExpand,
      }"
      copyable
    >
      {{ text }}
    </yc-editable-paragraph>
  </yc-flex>
</template>
```
