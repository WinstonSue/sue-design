<docs lang="zh-CN">
基础的双轴滚动容器。内容超出后会按需显示自定义滚动条。
</docs>

<docs lang="en-US">
Basic dual-axis scroll container. Custom scrollbars appear on demand when content overflows.
</docs>

<script setup lang="ts">
const rows = Array.from({ length: 14 }, (_, index) => ({
  key: index + 1,
  label: `Row ${index + 1}`,
  value: `Scrollable content ${index + 1}`,
}))
</script>

<template>
  <yc-scrollbar style="height: 260px; border: 1px solid var(--yc-color-border); border-radius: 12px;">
    <div style="min-width: 680px; padding: 16px;">
      <yc-flex justify="space-between" align="center" style="margin-bottom: 12px;">
        <yc-editable-text :level="5" style="margin: 0;">
          Activity Stream
        </yc-editable-text>
        <yc-tag color="processing">
          14 items
        </yc-tag>
      </yc-flex>

      <yc-flex vertical gap="small">
        <div
          v-for="item in rows"
          :key="item.key"
          style="display: grid; grid-template-columns: 120px 1fr 120px; gap: 12px; min-width: 640px; padding: 12px 14px; border-radius: 10px; background: color-mix(in srgb, var(--yc-color-fill-secondary), transparent 20%);"
        >
          <strong>{{ item.label }}</strong>
          <span>{{ item.value }}</span>
          <yc-tag :color="item.key % 2 === 0 ? 'success' : 'default'">
            {{ item.key % 2 === 0 ? 'Synced' : 'Queued' }}
          </yc-tag>
        </div>
      </yc-flex>
    </div>
  </yc-scrollbar>
</template>
