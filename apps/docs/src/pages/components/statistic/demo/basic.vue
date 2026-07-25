<docs lang="zh-CN">
简单的展示。
</docs>

<docs lang="en-US">
Simplest Usage.
</docs>

<template>
  <yc-row :gutter="16">
    <yc-col :span="12">
      <yc-statistic title="Active Users" :value="112893" />
    </yc-col>
    <yc-col :span="12">
      <yc-statistic title="Account Balance (CNY)" :value="112893" :precision="2" />
      <yc-button style="margin: 16px" type="primary">
        Recharge
      </yc-button>
    </yc-col>
    <yc-col :span="12">
      <yc-statistic title="Active Users" :value="112893" loading />
    </yc-col>
  </yc-row>
</template>
