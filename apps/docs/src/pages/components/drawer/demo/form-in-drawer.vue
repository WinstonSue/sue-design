<docs lang="zh-CN">
在抽屉中使用表单，底部操作区固定、表单内容可滚动。
</docs>

<docs lang="en-US">
Use a form in Drawer with bottom actions. Wrap body content with Flex `full -> fill + fixed` so the form scrolls and actions stay at the bottom.
</docs>

<script setup lang="ts">
import { PlusOutlined } from '@sue/design-web-vue'
import { reactive, ref } from 'vue'

const open = ref(false)

const formState = reactive({
  name: '',
  url: '',
  owner: undefined as string | undefined,
  type: undefined as string | undefined,
  approver: undefined as string | undefined,
  dateTime: undefined as any,
  description: '',
})

const ownerOptions = [
  { label: 'Xiaoxiao Fu', value: 'xiao' },
  { label: 'Maomao Zhou', value: 'mao' },
]
const typeOptions = [
  { label: 'private', value: 'private' },
  { label: 'public', value: 'public' },
]
const approverOptions = [
  { label: 'Jack Ma', value: 'jack' },
  { label: 'Tom Liu', value: 'tom' },
]
</script>

<template>
  <yc-button type="primary" @click="open = true">
    <template #icon>
      <PlusOutlined />
    </template>
    New account
  </yc-button>
  <yc-drawer
    v-model:open="open"
    title="Create a new account"
    :size="720"
    @close="open = false"
  >
    <yc-flex vertical container="full">
      <yc-flex container="fill" style="overflow: auto; padding: 24px;">
        <yc-form layout="vertical" :model="formState" :required-mark="false">
          <yc-row :gutter="16">
            <yc-col :span="12">
              <yc-form-item
                name="name"
                label="Name"
                :rules="[{ required: true, message: 'Please enter user name' }]"
              >
                <yc-input v-model:value="formState.name" placeholder="Please enter user name" />
              </yc-form-item>
            </yc-col>
            <yc-col :span="12">
              <yc-form-item
                name="url"
                label="Url"
                :rules="[{ required: true, message: 'Please enter url' }]"
              >
                <yc-space-compact block>
                  <yc-space-addon>http://</yc-space-addon>
                  <yc-input v-model:value="formState.url" placeholder="Please enter url" />
                  <yc-space-addon>.com</yc-space-addon>
                </yc-space-compact>
              </yc-form-item>
            </yc-col>
          </yc-row>
          <yc-row :gutter="16">
            <yc-col :span="12">
              <yc-form-item
                name="owner"
                label="Owner"
                :rules="[{ required: true, message: 'Please select an owner' }]"
              >
                <yc-select
                  v-model:value="formState.owner"
                  placeholder="Please select an owner"
                  :options="ownerOptions"
                />
              </yc-form-item>
            </yc-col>
            <yc-col :span="12">
              <yc-form-item
                name="type"
                label="Type"
                :rules="[{ required: true, message: 'Please choose the type' }]"
              >
                <yc-select
                  v-model:value="formState.type"
                  placeholder="Please choose the type"
                  :options="typeOptions"
                />
              </yc-form-item>
            </yc-col>
          </yc-row>
          <yc-row :gutter="16">
            <yc-col :span="12">
              <yc-form-item
                name="approver"
                label="Approver"
                :rules="[{ required: true, message: 'Please choose the approver' }]"
              >
                <yc-select
                  v-model:value="formState.approver"
                  placeholder="Please choose the approver"
                  :options="approverOptions"
                />
              </yc-form-item>
            </yc-col>
            <yc-col :span="12">
              <yc-form-item
                name="dateTime"
                label="DateTime"
                :rules="[{ required: true, message: 'Please choose the dateTime' }]"
              >
                <yc-range-picker
                  v-model:value="formState.dateTime"
                  style="width: 100%"
                  :get-popup-container="(trigger) => trigger.parentElement || document.body"
                />
              </yc-form-item>
            </yc-col>
          </yc-row>
          <yc-row :gutter="16">
            <yc-col :span="24">
              <yc-form-item
                name="description"
                label="Description"
                :rules="[{ required: true, message: 'please enter url description' }]"
              >
                <yc-textarea v-model:value="formState.description" :rows="4" placeholder="please enter url description" />
              </yc-form-item>
            </yc-col>
          </yc-row>
        </yc-form>
      </yc-flex>
      <yc-flex
        container="fixed"
        justify="flex-end"
        style="padding: 8px 24px; border-top: 1px solid var(--yc-color-split);"
      >
        <yc-space>
          <yc-button @click="open = false">
            Cancel
          </yc-button>
          <yc-button type="primary" @click="open = false">
            Submit
          </yc-button>
        </yc-space>
      </yc-flex>
    </yc-flex>
  </yc-drawer>
</template>
