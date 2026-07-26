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
  <sue-form name="dynamic_form_nest_item_no_style" :model="model" style="max-width: 600px">
    <sue-form-item label="Names">
      <sue-space direction="vertical" style="width: 100%">
        <sue-space
          v-for="(item, index) in model.items"
          :key="`item-${index}`"
          align="baseline"
          style="display: flex"
        >
          <sue-form-item
            no-style
            :name="['items', index, 'first']"
            :rules="[{ required: true, message: 'Missing first name' }]"
          >
            <sue-input v-model:value="item.first" placeholder="First Name" />
          </sue-form-item>
          <sue-form-item
            no-style
            :name="['items', index, 'last']"
            :rules="[{ required: true, message: 'Missing last name' }]"
          >
            <sue-input v-model:value="item.last" placeholder="Last Name" />
          </sue-form-item>
          <MinusCircleOutlined @click="removeItem(index)" />
        </sue-space>
      </sue-space>
    </sue-form-item>

    <sue-form-item :label="null">
      <sue-button type="dashed" block @click="addItem">
        <template #icon>
          <PlusOutlined />
        </template>
        Add field
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
