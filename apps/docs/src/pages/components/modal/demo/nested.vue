<script setup lang="ts">
import { message, Modal, notification, Select } from '@sue/design-web-vue'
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
  <yc-space>
    <yc-switch
      :style="{ position: 'relative', zIndex: isModalOpen ? 4000 : 0 }"
      checked-children="Open"
      un-checked-children="Close"
      :checked="isModalOpen"
      @change="(open: any) => isModalOpen = open"
    />
    <yc-button @click="onShowStatic">
      Static
    </yc-button>
    <yc-modal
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
      <yc-select open value="1" :options="options" />
      <yc-modal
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
        <yc-select open value="1" :options="options" />

        <yc-modal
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
          <yc-space wrap>
            <yc-button
              @click="() => {
                Modal.confirm({
                  title: 'Are you OK?',
                  content: 'I am OK',
                });
              }"
            >
              Static Confirm
            </yc-button>

            <yc-button
              @click="() => {
                message.success('Hello World');
                notification.success({
                  title: 'Hello World',
                });
              }"
            >
              Static Message, Notification
            </yc-button>

            <yc-button
              @click="() => {
                messageApi.success('Hello World');
                notificationApi.success({
                  title: 'Hello World',
                });
              }"
            >
              Hook Message, Notification
            </yc-button>
            <yc-select open value="1" :options="options" />
          </yc-space>
        </yc-modal>
      </yc-modal>
    </yc-modal>
    <messageContextHolder />
    <notificationContextHolder />
  </yc-space>
</template>
