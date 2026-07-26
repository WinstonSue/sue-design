# Form in Modal to Create

## Description (en-US)

Use form inside modal.

## Source

```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, ref, shallowRef } from 'vue'

interface Values {
  title?: string
  description?: string
  modifier?: string
}

const formRef = shallowRef<FormInstance>()
const open = ref(false)
const formValues = ref<Values>()

const model = reactive({
  title: '',
  description: '',
  modifier: 'public',
})

function handleCreate(values: Values) {
  console.log('Received values of form: ', values)
  formValues.value = values
  open.value = false
}
</script>

<template>
  <yc-space direction="vertical" style="width: 100%">
    <yc-button type="primary" @click="open = true">
      New Collection
    </yc-button>
    <pre>{{ JSON.stringify(formValues, null, 2) }}</pre>
  </yc-space>

  <yc-modal
    v-model:open="open"
    title="Create a new collection"
    ok-text="Create"
    cancel-text="Cancel"
    :ok-button-props="{ autoFocus: true, htmlType: 'submit' }"
    @cancel="open = false"
    @ok="formRef?.submit?.()"
  >
    <yc-form
      ref="formRef"
      layout="vertical"
      name="form_in_modal"
      :model="model"
      clear-on-destroy
      @finish="handleCreate"
    >
      <yc-form-item
        name="title"
        label="Title"
        :rules="[{ required: true, message: 'Please input the title of collection!' }]"
      >
        <yc-input v-model:value="model.title" />
      </yc-form-item>
      <yc-form-item name="description" label="Description">
        <yc-textarea v-model:value="model.description" />
      </yc-form-item>
      <yc-form-item name="modifier" class="collection-create-form_last-form-item">
        <yc-radio-group v-model:value="model.modifier">
          <yc-radio value="public">
            Public
          </yc-radio>
          <yc-radio value="private">
            Private
          </yc-radio>
        </yc-radio-group>
      </yc-form-item>
    </yc-form>
  </yc-modal>
</template>
```
