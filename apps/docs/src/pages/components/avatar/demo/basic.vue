<docs lang="zh-CN">
头像有三种尺寸，两种形状可选。
</docs>

<docs lang="en-US">
Three sizes and two shapes are available.
</docs>

<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-space direction="vertical" :size="16">
    <yc-space wrap :size="16">
      <yc-avatar :size="64">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar size="large">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar>
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar size="small">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar :size="14">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
    </yc-space>
    <yc-space wrap :size="16">
      <yc-avatar shape="square" :size="64">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar shape="square" size="large">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar shape="square" size="small">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar shape="square" :size="14">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
    </yc-space>
  </yc-space>
</template>
