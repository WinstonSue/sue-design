# Control between forms

## Description (en-US)

Coordinate data between multiple forms.

## Source

```vue
<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { SmileOutlined, UserOutlined } from '@sue/design-web-vue'
import { reactive, ref, shallowRef } from 'vue'

interface UserType { name: string, age: number }

const open = ref(false)
const users = ref<UserType[]>([])

const mainForm = reactive({
  group: '',
})

const userForm = reactive({
  name: '',
  age: undefined as number | undefined,
})

const userFormRef = shallowRef<FormInstance>()

function showUserModal() {
  open.value = true
}

function hideUserModal() {
  open.value = false
  userFormRef.value?.resetFields?.()
}

function handleUserFinish(values: any) {
  users.value = [...users.value, values as UserType]
  hideUserModal()
}

function handleFinish(values: any) {
  console.log('Finish:', values)
}
</script>

<template>
  <yc-form
    name="basicForm"
    :model="mainForm"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <yc-form-item name="group" label="Group Name" :rules="[{ required: true }]">
      <yc-input v-model:value="mainForm.group" />
    </yc-form-item>

    <yc-form-item label="User List">
      <yc-flex v-if="users.length" vertical gap="8">
        <yc-space v-for="user in users" :key="`${user.name}-${user.age}`">
          <yc-avatar>
            <UserOutlined />
          </yc-avatar>
          {{ `${user.name} - ${user.age}` }}
        </yc-space>
      </yc-flex>
      <yc-editable-text v-else type="secondary" class="yc-form-text">
        (<SmileOutlined /> No user yet.)
      </yc-editable-text>
    </yc-form-item>

    <yc-form-item :wrapper-col="{ offset: 8, span: 16 }">
      <yc-button html-type="submit" type="primary">
        Submit
      </yc-button>
      <yc-button html-type="button" style="margin-left: 8px" @click="showUserModal">
        Add User
      </yc-button>
    </yc-form-item>
  </yc-form>

  <yc-modal
    v-model:open="open"
    title="Add User"
    ok-text="Create"
    cancel-text="Cancel"
    @cancel="hideUserModal"
    @ok="userFormRef?.submit?.()"
  >
    <yc-form ref="userFormRef" layout="vertical" name="userForm" :model="userForm" @finish="handleUserFinish">
      <yc-form-item name="name" label="User Name" :rules="[{ required: true }]">
        <yc-input v-model:value="userForm.name" />
      </yc-form-item>
      <yc-form-item name="age" label="User Age" :rules="[{ required: true }]">
        <yc-input-number v-model:value="userForm.age" style="width: 100%" />
      </yc-form-item>
    </yc-form>
  </yc-modal>
</template>
```
