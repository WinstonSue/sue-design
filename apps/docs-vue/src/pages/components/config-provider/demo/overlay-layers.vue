<script setup lang="ts">
import { ref } from 'vue'
import { Button, ConfigProvider, Modal, Popover, Select, Space } from '@w-sue/design-web-vue'

const pageOpen = ref(false)
const modalOpen = ref(false)
const nextOpen = ref(false)
const options = [{ value: 'First option' }, { value: 'Second option' }]
function openModal() {
  pageOpen.value = true
  modalOpen.value = true
}
</script>

<template>
  <ConfigProvider :theme="{ token: { zIndexPopupBase: 1000 } }">
    <Space wrap>
      <Select :open="pageOpen" :options="options" style="width: 180px" @open-change="pageOpen = $event" />
      <Button @click="openModal">Open Modal above Select</Button>
    </Space>
    <Modal v-model:open="modalOpen" title="Modal scope" :footer="null">
      <Space wrap>
        <Select :options="options" style="width: 180px" />
        <Popover trigger="click">
          <template #content><Select :options="options" style="width: 180px" /></template>
          <Button>Nested panel</Button>
        </Popover>
        <Button @click="nextOpen = true">Open another Modal</Button>
      </Space>
      <Modal v-model:open="nextOpen" title="Next scope" :footer="null">
        <Select :options="options" style="width: 180px" />
      </Modal>
    </Modal>
  </ConfigProvider>
</template>
