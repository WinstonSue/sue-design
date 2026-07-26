<docs lang="zh-CN">
设置 `full` 让 Spin 撑满父容器，并使加载指示符在该区域居中。
</docs>

<docs lang="en-US">
Use `full` to make Spin fill its parent and center the loading indicator within that area.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <div class="spin-full-demo-frame">
      <sue-spin :spinning="loading" full>
        <div class="spin-full-demo-content">
          <div class="spin-full-demo-title">
            Content area
          </div>
          <div class="spin-full-demo-body">
            This block keeps 100% height inside Spin.
          </div>
        </div>
      </sue-spin>
    </div>
    <sue-flex align="center" gap="small">
      <span>Loading state:</span>
      <sue-switch v-model:checked="loading" />
    </sue-flex>
  </sue-flex>
</template>

<style scoped>
.spin-full-demo-frame {
  height: 180px;
  overflow: hidden;
  border: 1px solid var(--sue-color-border-secondary);
  border-radius: 6px;
}

.spin-full-demo-content {
  box-sizing: border-box;
  display: flex;
  height: 100%;
  padding: 16px;
  flex-direction: column;
  justify-content: space-between;
  background: var(--sue-color-bg-layout);
}

.spin-full-demo-title {
  color: var(--sue-color-text);
  font-weight: 600;
}

.spin-full-demo-body {
  color: var(--sue-color-text-secondary);
}
</style>
