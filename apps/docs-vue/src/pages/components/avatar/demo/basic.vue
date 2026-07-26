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
  <sue-space direction="vertical" :size="16">
    <sue-space wrap :size="16">
      <sue-avatar :size="64">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar size="large">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar>
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar size="small">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar :size="14">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
    </sue-space>
    <sue-space wrap :size="16">
      <sue-avatar shape="square" :size="64">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar shape="square" size="large">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar shape="square" size="small">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar shape="square" :size="14">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
    </sue-space>
  </sue-space>
</template>
