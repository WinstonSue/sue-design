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
  <sue-checkbox-group v-model:value="value" style="width: 100%" @change="onChange">
    <sue-row>
      <sue-col :span="8">
        <sue-checkbox value="A">
          A
        </sue-checkbox>
      </sue-col>
      <sue-col :span="8">
        <sue-checkbox value="B">
          B
        </sue-checkbox>
      </sue-col>
      <sue-col :span="8">
        <sue-checkbox value="C">
          C
        </sue-checkbox>
      </sue-col>
      <sue-col :span="8">
        <sue-checkbox value="D">
          D
        </sue-checkbox>
      </sue-col>
      <sue-col :span="8">
        <sue-checkbox value="E">
          E
        </sue-checkbox>
      </sue-col>
    </sue-row>
  </sue-checkbox-group>
</template>
