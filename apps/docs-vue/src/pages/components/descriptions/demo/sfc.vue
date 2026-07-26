<docs lang="zh-CN">
支持 SFC 模式，完整覆盖 items + contentRender 场景。
</docs>

<docs lang="en-US">
Support SFC mode with full `items` + `contentRender` case.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-descriptions title="User Info" bordered>
    <yc-descriptions-item label="Product">
      Cloud Database
    </yc-descriptions-item>
    <yc-descriptions-item label="Billing Mode">
      Prepaid
    </yc-descriptions-item>
    <yc-descriptions-item label="Automatic Renewal">
      YES
    </yc-descriptions-item>
    <yc-descriptions-item label="Order time">
      2018-04-24 18:00:00
    </yc-descriptions-item>
    <yc-descriptions-item label="Usage Time" :span="2">
      2019-04-24 18:00:00
    </yc-descriptions-item>
    <yc-descriptions-item label="Status" :span="3">
      <yc-badge status="processing" text="running" />
    </yc-descriptions-item>
    <yc-descriptions-item label="Negotiated Amount">
      $80.00
    </yc-descriptions-item>
    <yc-descriptions-item label="Discount">
      $20.00
    </yc-descriptions-item>
    <yc-descriptions-item label="Official Receipts">
      $60.00
    </yc-descriptions-item>
    <yc-descriptions-item label="Config Info">
      Data disk type: MongoDB
      <br>
      Database version: 3.4
      <br>
      Package: dds.mongo.mid
      <br>
      Storage space: 10 GB
      <br>
      Replication factor: 3
      <br>
      Region: East China 1
      <br>
    </yc-descriptions-item>
  </yc-descriptions>
</template>
