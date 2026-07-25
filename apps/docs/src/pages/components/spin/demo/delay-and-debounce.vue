<docs lang="zh-CN">
延迟显示 loading 效果。当 spinning 状态在 `delay` 时间内结束，则不显示 loading 状态。
</docs>

<docs lang="en-US">
Specifies a delay for loading state. If `spinning` ends during delay, loading status won't appear.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
</script>

<template>
  <yc-flex gap="middle" vertical>
    <yc-spin :spinning="loading" :delay="500">
      <yc-alert
        message="Alert message title"
        description="Further details about the context of this alert."
        type="info"
      />
    </yc-spin>
    <yc-flex align="center" gap="small">
      <span>Loading state:</span>
      <yc-switch v-model:checked="loading" />
    </yc-flex>
  </yc-flex>
</template>
