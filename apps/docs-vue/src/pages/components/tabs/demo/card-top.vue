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
    <sue-tabs type="card" :items="items">
      <template #contentRender="{ item }">
        <p>Content of Tab Pane {{ item.key }}</p>
        <p>Content of Tab Pane {{ item.key }}</p>
        <p>Content of Tab Pane {{ item.key }}</p>
      </template>
    </sue-tabs>
  </div>
</template>

<style scoped>
.card-top-tabs :deep(.sue-tabs.sue-tabs-card) {
  .sue-tabs-content {
    padding: 16px;
    background: var(--sue-color-bg-container);
  }

  .sue-tabs-nav {
    margin: 0;

    .sue-tabs-nav-wrap > .sue-tabs-nav-list > .sue-tabs-tab {
      background: transparent;
      border-color: transparent;

      &.sue-tabs-tab-active {
        border-color: var(--sue-color-border-bg);
        background: var(--sue-color-bg-container);
      }
    }

    &::before {
      display: none;
    }
  }
}
</style>
