<docs lang="zh-CN">
可以通过 `statusRender` 的值控制二维码不同状态的渲染逻辑。
</docs>

<docs lang="en-US">
You can control the rendering logic of the QR code in different states through the value of `statusRender`.
</docs>

<script setup lang="ts">
import { CheckCircleFilled, CloseCircleFilled, ReloadOutlined } from '@sue/design-web-vue'

const value = 'https://antdv-next.com'
</script>

<template>
  <sue-flex gap="middle" wrap>
    <sue-qrcode :value="value" status="loading">
      <template #statusRender="info">
        <template v-if="info.status === 'loading'">
          <sue-space direction="vertical">
            <sue-spin />
            <p>Loading...</p>
          </sue-space>
        </template>
      </template>
    </sue-qrcode>
    <sue-qrcode :value="value" status="expired" @refresh="() => console.log('refresh')">
      <template #statusRender="info">
        <template v-if="info.status === 'expired'">
          <div>
            <CloseCircleFilled style="color: red" /> {{ info?.locale?.expired }}
            <p>
              <sue-button type="link" @click="info?.onRefresh">
                <ReloadOutlined /> {{ info?.locale?.refresh }}
              </sue-button>
            </p>
          </div>
        </template>
      </template>
    </sue-qrcode>

    <sue-qrcode :value="value" status="scanned">
      <template #statusRender="info">
        <template v-if="info.status === 'scanned'">
          <div>
            <CheckCircleFilled style="color:green" /> {{ info?.locale?.scanned }}
          </div>
        </template>
      </template>
    </sue-qrcode>
  </sue-flex>
</template>
