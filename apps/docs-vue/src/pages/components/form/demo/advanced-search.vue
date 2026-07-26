<docs lang="zh-CN">
可展开的高级搜索表单。
</docs>

<docs lang="en-US">
Advanced search form with expand/collapse.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { computed, reactive, ref, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()
const expand = ref(false)
const model = reactive<Record<string, string>>({})

const fieldCount = computed(() => (expand.value ? 10 : 6))

const selectOptions = [
  {
    value: '1',
    label: 'longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglong',
  },
  {
    value: '2',
    label: '222',
  },
]

function handleFinish(values: any) {
  console.log('Received values of form:', values)
}

function handleReset() {
  formRef.value?.resetFields?.()
}
</script>

<template>
  <yc-form
    ref="formRef"
    name="advanced_search"
    :model="model"
    style="max-width: none; background: #fafafa; border-radius: 8px; padding: 24px"
    @finish="handleFinish"
  >
    <yc-row :gutter="24">
      <yc-col v-for="i in fieldCount" :key="i" :span="8">
        <yc-form-item
          v-if="i % 3 !== 1"
          :name="`field-${i - 1}`"
          :label="`Field ${i - 1}`"
          :rules="[{ required: true, message: 'Input something!' }]"
        >
          <yc-input v-model:value="model[`field-${i - 1}`]" placeholder="placeholder" />
        </yc-form-item>
        <yc-form-item
          v-else
          :name="`field-${i - 1}`"
          :label="`Field ${i - 1}`"
          :rules="[{ required: true, message: 'Select something!' }]"
        >
          <yc-select
            v-model:value="model[`field-${i - 1}`]"
            :options="selectOptions"
            placeholder="Select"
          />
        </yc-form-item>
      </yc-col>
    </yc-row>

    <div style="text-align: end">
      <yc-space size="small">
        <yc-button type="primary" html-type="submit">
          Search
        </yc-button>
        <yc-button html-type="button" @click="handleReset">
          Clear
        </yc-button>
        <yc-button type="link" size="small" @click="expand = !expand">
          <DownOutlined :style="{ transform: expand ? 'rotate(180deg)' : undefined }" />
          {{ expand ? 'Collapse' : 'Expand' }}
        </yc-button>
      </yc-space>
    </div>
  </yc-form>

  <div style="line-height: 200px; text-align: center; background: #fafafa; border-radius: 8px; margin-top: 16px">
    Search Result List
  </div>
</template>
