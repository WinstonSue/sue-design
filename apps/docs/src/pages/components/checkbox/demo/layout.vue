<docs lang="zh-CN">
CheckboxGroup 内嵌 Checkbox 并与 Grid 组件一起使用，可以实现灵活的布局。
</docs>

<docs lang="en-US">
We can use Checkbox and Grid in CheckboxGroup, to implement complex layout.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const value = ref([])

function onChange(checkedValues: any[]) {
  console.log('checked = ', checkedValues)
}
</script>

<template>
  <yc-checkbox-group v-model:value="value" style="width: 100%" @change="onChange">
    <yc-row>
      <yc-col :span="8">
        <yc-checkbox value="A">
          A
        </yc-checkbox>
      </yc-col>
      <yc-col :span="8">
        <yc-checkbox value="B">
          B
        </yc-checkbox>
      </yc-col>
      <yc-col :span="8">
        <yc-checkbox value="C">
          C
        </yc-checkbox>
      </yc-col>
      <yc-col :span="8">
        <yc-checkbox value="D">
          D
        </yc-checkbox>
      </yc-col>
      <yc-col :span="8">
        <yc-checkbox value="E">
          E
        </yc-checkbox>
      </yc-col>
    </yc-row>
  </yc-checkbox-group>
</template>
