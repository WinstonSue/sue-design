<docs lang="zh-CN">
同时设置 `color` 和 `variant` 属性，可以衍生出更多的变体按钮。
</docs>

<docs lang="en-US">
You can set the `color` and `variant` attributes at the same time can derive more variant buttons.
</docs>

<script setup lang="ts">
import { useResponsive } from '@sue/design-web-vue'

const { xl } = useResponsive()
</script>

<template>
  <yc-config-provider :component-size="xl ? 'medium' : 'small'">
    <yc-flex vertical gap="small">
      <yc-flex gap="small" wrap>
        <yc-button color="default" variant="solid">
          Solid
        </yc-button>
        <yc-button color="default" variant="outlined">
          Outlined
        </yc-button>
        <yc-button color="default" variant="dashed">
          Dashed
        </yc-button>
        <yc-button color="default" variant="filled">
          Filled
        </yc-button>
        <yc-button color="default" variant="text">
          Text
        </yc-button>
        <yc-button color="default" variant="link">
          Link
        </yc-button>
      </yc-flex>
      <yc-flex gap="small" wrap>
        <yc-button color="primary" variant="solid">
          Solid
        </yc-button>
        <yc-button color="primary" variant="outlined">
          Outlined
        </yc-button>
        <yc-button color="primary" variant="dashed">
          Dashed
        </yc-button>
        <yc-button color="primary" variant="filled">
          Filled
        </yc-button>
        <yc-button color="primary" variant="text">
          Text
        </yc-button>
        <yc-button color="primary" variant="link">
          Link
        </yc-button>
      </yc-flex>
      <yc-flex gap="small" wrap>
        <yc-button color="danger" variant="solid">
          Solid
        </yc-button>
        <yc-button color="danger" variant="outlined">
          Outlined
        </yc-button>
        <yc-button color="danger" variant="dashed">
          Dashed
        </yc-button>
        <yc-button color="danger" variant="filled">
          Filled
        </yc-button>
        <yc-button color="danger" variant="text">
          Text
        </yc-button>
        <yc-button color="danger" variant="link">
          Link
        </yc-button>
      </yc-flex>
      <yc-flex gap="small" wrap>
        <yc-button color="magenta" variant="solid">
          Solid
        </yc-button>
        <yc-button color="magenta" variant="outlined">
          Outlined
        </yc-button>
        <yc-button color="magenta" variant="dashed">
          Dashed
        </yc-button>
        <yc-button color="magenta" variant="filled">
          Filled
        </yc-button>
        <yc-button color="magenta" variant="text">
          Text
        </yc-button>
        <yc-button color="magenta" variant="link">
          Link
        </yc-button>
      </yc-flex>
      <yc-flex gap="small" wrap>
        <yc-button color="purple" variant="solid">
          Solid
        </yc-button>
        <yc-button color="purple" variant="outlined">
          Outlined
        </yc-button>
        <yc-button color="purple" variant="dashed">
          Dashed
        </yc-button>
        <yc-button color="purple" variant="filled">
          Filled
        </yc-button>
        <yc-button color="purple" variant="text">
          Text
        </yc-button>
        <yc-button color="purple" variant="link">
          Link
        </yc-button>
      </yc-flex>
      <yc-flex gap="small" wrap>
        <yc-button color="cyan" variant="solid">
          Solid
        </yc-button>
        <yc-button color="cyan" variant="outlined">
          Outlined
        </yc-button>
        <yc-button color="cyan" variant="dashed">
          Dashed
        </yc-button>
        <yc-button color="cyan" variant="filled">
          Filled
        </yc-button>
        <yc-button color="cyan" variant="text">
          Text
        </yc-button>
        <yc-button color="cyan" variant="link">
          Link
        </yc-button>
      </yc-flex>
    </yc-flex>
  </yc-config-provider>
</template>

<style scoped>

</style>
