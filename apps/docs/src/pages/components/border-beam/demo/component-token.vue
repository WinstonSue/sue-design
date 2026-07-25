<docs lang="zh-CN">
通过 `ConfigProvider` 的 theme.components 可以覆盖 BorderBeam 的 `lineWidth` token，从而调整流光的线宽。
</docs>

<docs lang="en-US">
Override the BorderBeam `lineWidth` token via `ConfigProvider` theme.components to adjust the beam thickness.
</docs>

<script setup lang="ts">
const customTheme = {
  components: {
    BorderBeam: { lineWidth: 3 },
  },
}
</script>

<template>
  <yc-flex :gap="24" wrap>
    <div :style="{ width: '320px' }">
      <yc-border-beam>
        <yc-card title="Default line width">
          <yc-editable-text type="secondary">
            Uses the default global lineWidth token from the current theme.
          </yc-editable-text>
        </yc-card>
      </yc-border-beam>
    </div>
    <yc-config-provider :theme="customTheme">
      <div :style="{ width: '320px' }">
        <yc-border-beam>
          <yc-card title="Custom line width">
            <yc-editable-text type="secondary">
              Override lineWidth from theme.token.
            </yc-editable-text>
          </yc-card>
        </yc-border-beam>
      </div>
    </yc-config-provider>
  </yc-flex>
</template>
