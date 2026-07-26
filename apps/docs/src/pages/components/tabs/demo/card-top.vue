<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'

const items: TabsProps['items'] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab Title ${id}`,
  }
})
</script>

<template>
  <div class="card-top-tabs">
    <yc-tabs type="card" :items="items">
      <template #contentRender="{ item }">
        <p>Content of Tab Pane {{ item.key }}</p>
        <p>Content of Tab Pane {{ item.key }}</p>
        <p>Content of Tab Pane {{ item.key }}</p>
      </template>
    </yc-tabs>
  </div>
</template>

<style scoped>
.card-top-tabs :deep(.yc-tabs.yc-tabs-card) {
  .yc-tabs-content {
    padding: 16px;
    background: var(--yc-color-bg-container);
  }

  .yc-tabs-nav {
    margin: 0;

    .yc-tabs-nav-wrap > .yc-tabs-nav-list > .yc-tabs-tab {
      background: transparent;
      border-color: transparent;

      &.yc-tabs-tab-active {
        border-color: var(--yc-color-border-bg);
        background: var(--yc-color-bg-container);
      }
    }

    &::before {
      display: none;
    }
  }
}
</style>
