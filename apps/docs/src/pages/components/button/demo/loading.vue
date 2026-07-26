<docs lang="zh-CN">
添加 `loading` 属性即可让按钮处于加载状态，`loading.icon` 可以自定义加载图标，最后三个按钮演示点击后进入加载状态。
</docs>

<docs lang="en-US">
A loading indicator can be added to a button by setting the `loading` property on the `Button`. The `loading.icon` can be used to customize the loading icon.
</docs>

<script setup lang="ts">
import { PoweroffOutlined, SyncOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const loadings = ref<boolean[]>([])
function enterLoading(index: number) {
  loadings.value[index] = true
  setTimeout(() => {
    loadings.value[index] = false
  }, 3000)
}
</script>

<template>
  <yc-flex gap="small" vertical>
    <yc-flex gap="small" align="center" wrap>
      <yc-button type="primary" loading>
        Loading
      </yc-button>
      <yc-button type="primary" size="small" loading>
        Loading
      </yc-button>
      <yc-button type="primary" loading>
        <template #icon>
          <PoweroffOutlined />
        </template>
      </yc-button>
      <yc-button type="primary" loading>
        Loading Icon
        <template #loadingIcon>
          <SyncOutlined spin />
        </template>
      </yc-button>
    </yc-flex>
    <yc-flex gap="small" wrap>
      <yc-button type="primary" :loading="loadings[0]" @click="enterLoading(0)">
        Icon Start
      </yc-button>
      <yc-button type="primary" :loading="loadings[2]" @click="enterLoading(2)">
        IconEnd
      </yc-button>
      <yc-button type="primary" :loading="loadings[1]" @click="enterLoading(1)">
        Icon Replace
        <template #icon>
          <PoweroffOutlined />
        </template>
      </yc-button>
      <yc-button type="primary" :loading="loadings[3]" @click="enterLoading(3)">
        <template #icon>
          <PoweroffOutlined />
        </template>
      </yc-button>
      <yc-button type="primary" :loading="loadings[3]" @click="enterLoading(3)">
        <template #icon>
          <PoweroffOutlined />
        </template>
        <template #loadingIcon>
          <SyncOutlined spin />
        </template>
        Loading Icon
      </yc-button>
    </yc-flex>
  </yc-flex>
</template>
