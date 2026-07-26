<docs lang="zh-CN">
通过 `panelRender` 自由控制面板的渲染。
</docs>

<docs lang="en-US">
Rendering of the free control panel via `panelRender`.
</docs>

<script setup lang="ts">
import { cyan, generate, green, presetPalettes, red } from '@ant-design/colors'
import { theme } from '@sue/design-web-vue'
import { computed, shallowRef } from 'vue'

const { useToken } = theme
const { token } = useToken()

const color = shallowRef('#1677ff')
const layoutColor = shallowRef(token.value.colorPrimary)

function genPresets(presets = presetPalettes) {
  return Object.entries(presets).map(([label, colors]) => ({
    label,
    colors,
    key: label,
  }))
}

const presets = computed<any[]>(() => genPresets({
  primary: generate(token.value.colorPrimary),
  red,
  green,
  cyan,
}))
</script>

<template>
  <yc-space vertical>
    <yc-space>
      <span>Add title:</span>
      <yc-color-picker v-model:value="color">
        <template #panelRender="{ panel }">
          <div class="custom-panel">
            <div style="font-size: 12px;color: rgba(0,0,0,.88);line-height: 20px;margin-bottom: 8px">
              Color Picker
            </div>
            <component :is="panel" />
          </div>
        </template>
      </yc-color-picker>
    </yc-space>
    <yc-space>
      <span>Horizontal layout:</span>
      <yc-color-picker
        v-model:value="layoutColor"
        :styles="{ popupOverlayInner: { width: '480px' } }"
        :presets="presets"
      >
        <template #panelRender="{ extra: { components } }">
          <yc-row justify="space-between" :wrap="false">
            <yc-col :span="12">
              <component :is="components.Presets" />
            </yc-col>
            <yc-divider vertical style="height: auto" />
            <yc-col flex="auto">
              <component :is="components.Picker" />
            </yc-col>
          </yc-row>
        </template>
      </yc-color-picker>
    </yc-space>
  </yc-space>
</template>

<style>
.custom-panel {
  width: 100%;
}
</style>
