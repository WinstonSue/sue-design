<docs lang="zh-CN">
在卡片中展示统计数值。
</docs>

<docs lang="en-US">
Display statistic data in Card.
</docs>

<script setup lang="ts">
import { ArrowDownOutlined, ArrowUpOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-row :gutter="16">
    <yc-col :span="12">
      <yc-card variant="borderless">
        <yc-statistic title="Active" :value="11.28" :precision="2" :styles="{ content: { color: '#3f8600' } }" suffix="%">
          <template #prefix>
            <ArrowUpOutlined />
          </template>
        </yc-statistic>
      </yc-card>
    </yc-col>
    <yc-col :span="12">
      <yc-card variant="borderless">
        <yc-statistic title="Idle" :value="9.3" :precision="2" :styles="{ content: { color: '#cf1322' } }" suffix="%">
          <template #prefix>
            <ArrowDownOutlined />
          </template>
        </yc-statistic>
      </yc-card>
    </yc-col>
  </yc-row>
</template>
