<docs lang="zh-CN">
使用 noStyle 组合多个字段。
</docs>

<docs lang="en-US">
Combine fields with noStyle form items.
</docs>

<script setup lang="ts">
import { MinusCircleOutlined, PlusOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  items: [
    { first: '', last: '' },
  ],
})

function addItem() {
  model.items.push({ first: '', last: '' })
}

function removeItem(index: number) {
  model.items.splice(index, 1)
}
</script>

<template>
  <yc-form name="dynamic_form_nest_item_no_style" :model="model" style="max-width: 600px">
    <yc-form-item label="Names">
      <yc-space direction="vertical" style="width: 100%">
        <yc-space
          v-for="(item, index) in model.items"
          :key="`item-${index}`"
          align="baseline"
          style="display: flex"
        >
          <yc-form-item
            no-style
            :name="['items', index, 'first']"
            :rules="[{ required: true, message: 'Missing first name' }]"
          >
            <yc-input v-model:value="item.first" placeholder="First Name" />
          </yc-form-item>
          <yc-form-item
            no-style
            :name="['items', index, 'last']"
            :rules="[{ required: true, message: 'Missing last name' }]"
          >
            <yc-input v-model:value="item.last" placeholder="Last Name" />
          </yc-form-item>
          <MinusCircleOutlined @click="removeItem(index)" />
        </yc-space>
      </yc-space>
    </yc-form-item>

    <yc-form-item :label="null">
      <yc-button type="dashed" block @click="addItem">
        <template #icon>
          <PlusOutlined />
        </template>
        Add field
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
