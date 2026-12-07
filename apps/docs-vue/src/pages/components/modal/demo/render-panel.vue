<script setup lang="ts">
import { Modal } from '@w-sue/design-web-vue'

/** Test usage. Do not use in your production. */
const InternalPanel = (Modal as any)._InternalPanelDoNotUseOrYouWillBeFired
</script>

<template>
  <div style="display: flex; flex-direction: column; row-gap: 16px">
    <InternalPanel title="Hello World!" style="width: 100%; height: 200px">
      Hello World?!
    </InternalPanel>

    <InternalPanel type="success" style="width: 200px; height: 150px">
      A good news!
    </InternalPanel>

    <InternalPanel title="Confirm This?" type="confirm" style="width: 300px; height: 200px">
      Some descriptions.
    </InternalPanel>

    <InternalPanel
      type="confirm"
      title="Custom Footer Render"
      style="width: 380px; height: 200px"
    >
      <sue-editable-paragraph>
        <a href="">
          Feature #44318
        </a>
      </sue-editable-paragraph>
      <template #footer="{ originNode, extra: { OkBtn, CancelBtn } }">
        <sue-space vertical>
          <sue-space>
            <component :is="originNode" />
          </sue-space>
          <sue-space>
            <component :is="CancelBtn" />
            <sue-button danger type="primary">
              Custom
            </sue-button>
            <component :is="OkBtn" />
          </sue-space>
        </sue-space>
      </template>
    </InternalPanel>
  </div>
</template>
