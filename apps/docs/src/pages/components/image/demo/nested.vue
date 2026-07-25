<docs lang="zh-CN">
嵌套在弹框当中使用。
</docs>

<docs lang="en-US">
Nested in the modal.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const show1 = ref(false)
const show2 = ref(false)
const show3 = ref(false)

function handlePreviewGroupChange(current: number, prev: number) {
  console.log(`current index: ${current}, prev index: ${prev}`)
}
</script>

<template>
  <yc-button @click="show1 = true">
    showModal
  </yc-button>
  <yc-modal
    v-model:open="show1"
    @cancel="show1 = false"
    @ok="show1 = false"
  >
    <yc-button @click="show2 = true">
      test2
    </yc-button>
    <yc-modal
      v-model:open="show2"
      @cancel="show2 = false"
      @ok="show2 = false"
    >
      <yc-button @click="show3 = true">
        test3
      </yc-button>
      <yc-modal
        v-model:open="show3"
        @cancel="show3 = false"
        @ok="show3 = false"
      >
        <yc-image
          :width="200"
          alt="svg image"
          src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
        />
        <yc-divider />
        <yc-image-preview-group
          :preview="{
            onChange: handlePreviewGroupChange,
          }"
        >
          <yc-image
            :width="200"
            alt="svg image"
            src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
          />
          <yc-image
            :width="200"
            src="https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg"
          />
        </yc-image-preview-group>
      </yc-modal>
    </yc-modal>
  </yc-modal>
</template>
