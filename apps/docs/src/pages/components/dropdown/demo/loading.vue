<docs lang="zh-CN">
添加 `loading` 属性即可让按钮处于加载状态，最后两个按钮演示点击后进入加载状态。
</docs>

<docs lang="en-US">
A loading indicator can be added to a button by setting the `loading` property.
</docs>

<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined, EllipsisOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const items: MenuItemType[] = [
  {
    label: 'Submit and continue',
    key: '1',
  },
]

const loadings = ref<boolean[]>([])

function enterLoading(index: number) {
  const nextLoadings = [...loadings.value]
  nextLoadings[index] = true
  loadings.value = nextLoadings
  setTimeout(() => {
    const resetLoadings = [...loadings.value]
    resetLoadings[index] = false
    loadings.value = resetLoadings
  }, 6000)
}
</script>

<template>
  <yc-space direction="vertical">
    <yc-space-compact>
      <yc-button type="primary" loading>
        Submit
      </yc-button>
      <yc-dropdown :menu="{ items }">
        <yc-button type="primary">
          <template #icon>
            <EllipsisOutlined />
          </template>
        </yc-button>
      </yc-dropdown>
    </yc-space-compact>
    <yc-space-compact size="small">
      <yc-button type="primary" loading>
        Submit
      </yc-button>
      <yc-dropdown :menu="{ items }">
        <yc-button type="primary">
          <template #icon>
            <EllipsisOutlined />
          </template>
        </yc-button>
      </yc-dropdown>
    </yc-space-compact>
    <yc-space-compact>
      <yc-button type="primary" :loading="loadings[0]" @click="enterLoading(0)">
        Submit
      </yc-button>
      <yc-dropdown :menu="{ items }">
        <yc-button type="primary">
          <template #icon>
            <EllipsisOutlined />
          </template>
        </yc-button>
      </yc-dropdown>
    </yc-space-compact>
    <yc-space-compact>
      <yc-button :loading="loadings[1]" @click="enterLoading(1)">
        Submit
      </yc-button>
      <yc-dropdown :menu="{ items }">
        <yc-button>
          <template #icon>
            <DownOutlined />
          </template>
        </yc-button>
      </yc-dropdown>
    </yc-space-compact>
  </yc-space>
</template>
