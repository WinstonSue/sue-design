<script setup lang="ts">
import { message, Modal, notification, Select } from '@w-sue/design-web-vue'
import { h, ref } from 'vue'

const options = [
  {
    label: 'Option 1',
    value: '1',
  },
  {
    label: 'Option 2',
    value: '2',
  },
]

const [messageApi, messageContextHolder] = message.useMessage()
const [notificationApi, notificationContextHolder] = notification.useNotification()

const isModalOpen = ref<boolean>(false)

function onShowStatic() {
  Modal.confirm({
    content: () => h(Select, { open: true, value: '1', options }),
  })
}
</script>

<template>
  <sue-space>
    <sue-switch
      :style="{ position: 'relative', zIndex: isModalOpen ? 4000 : 0 }"
      checked-children="Open"
      un-checked-children="Close"
      :checked="isModalOpen"
      @change="(open: any) => isModalOpen = open"
    />
    <sue-button @click="onShowStatic">
      Static
    </sue-button>
    <sue-modal
      title="Basic Modal"
      :open="isModalOpen"
      destroy-on-hidden
      :mask-closable="false"
      :closable="false"
      :styles="{
        container: {
          marginBlockStart: '100px',
        },
      }"
      @cancel="() => isModalOpen = false"
    >
      <sue-select open value="1" :options="options" />
      <sue-modal
        title="Nested Modal"
        :open="isModalOpen"
        destroy-on-hidden
        :mask="false"
        :mask-closable="false"
        :closable="false"
        :styles="{
          container: {
            marginBlockStart: '250px',
          },
          body: {
            display: 'flex',
            justifyContent: 'center',
          },
        }"
        @cancel="() => isModalOpen = false"
      >
        <sue-select open value="1" :options="options" />

        <sue-modal
          title="Nested Modal"
          :open="isModalOpen"
          destroy-on-hidden
          :mask="false"
          :mask-closable="false"
          :closable="false"
          :styles="{
            container: {
              marginBlockStart: '400px',
            },
            body: {
              display: 'flex',
              justifyContent: 'flex-end',
            },
          }"
          @cancel="() => isModalOpen = false"
        >
          <sue-space wrap>
            <sue-button
              @click="() => {
                Modal.confirm({
                  title: 'Are you OK?',
                  content: 'I am OK',
                });
              }"
            >
              Static Confirm
            </sue-button>

            <sue-button
              @click="() => {
                message.success('Hello World');
                notification.success({
                  title: 'Hello World',
                });
              }"
            >
              Static Message, Notification
            </sue-button>

            <sue-button
              @click="() => {
                messageApi.success('Hello World');
                notificationApi.success({
                  title: 'Hello World',
                });
              }"
            >
              Hook Message, Notification
            </sue-button>
            <sue-select open value="1" :options="options" />
          </sue-space>
        </sue-modal>
      </sue-modal>
    </sue-modal>
    <messageContextHolder />
    <notificationContextHolder />
  </sue-space>
</template>
