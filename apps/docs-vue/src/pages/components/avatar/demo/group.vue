import { Hexagon, User } from '@lucide/vue'
<docs lang="zh-CN">
头像组合展现。
</docs>

<docs lang="en-US">
Avatar group display.
</docs>

<script setup lang="ts">

</script>

<template>
  <div>
    <sue-avatar-group>
      <sue-avatar src="/demo/avatar.svg" />
      <a href="#">
        <sue-avatar style="background-color: #f56a00;">
          K
        </sue-avatar>
      </a> 
      <sue-tooltip title="Ant User" placement="top">
        <sue-avatar style="background-color: #87d068;">
          <template #icon>
            <User  />
          </template>
        </sue-avatar>
      </sue-tooltip>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <Hexagon  />
        </template>
      </sue-avatar>
    </sue-avatar-group>
    <sue-divider />
    <sue-avatar-group
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf' },
      }"
    >
      <sue-avatar src="/demo/avatar-2.svg" />
      <sue-avatar style="background-color: #f56a00;">
        K
      </sue-avatar>
      <sue-tooltip title="Ant User" placement="top">
        <sue-avatar style="background-color: #87d068;">
          <template #icon>
            <User  />
          </template>
        </sue-avatar>
      </sue-tooltip>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <Hexagon  />
        </template>
      </sue-avatar>
    </sue-avatar-group>
    <sue-divider />
    <sue-avatar-group
      size="large"
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf' },
      }"
    >
      <sue-avatar src="/demo/avatar-3.svg" />
      <sue-avatar style="background-color: #f56a00;">
        K
      </sue-avatar>
      <sue-tooltip title="Ant User" placement="top">
        <sue-avatar style="background-color: #87d068;">
          <template #icon>
            <User  />
          </template>
        </sue-avatar>
      </sue-tooltip>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <Hexagon  />
        </template>
      </sue-avatar>
    </sue-avatar-group>
    <sue-divider />
    <sue-avatar-group
      size="large"
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf', cursor: 'pointer' },
        popover: { trigger: 'click' },
      }"
    >
      <sue-avatar src="/demo/avatar.svg" />
      <sue-avatar style="background-color: #f56a00;">
        K
      </sue-avatar>
      <sue-tooltip title="Ant User" placement="top">
        <sue-avatar style="background-color: #87d068;">
          <template #icon>
            <User  />
          </template>
        </sue-avatar>
      </sue-tooltip>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <Hexagon  />
        </template>
      </sue-avatar>
    </sue-avatar-group>
    <sue-divider />
    <sue-avatar-group shape="square">
      <sue-avatar style="background-color: #fde3cf;">
        A
      </sue-avatar>
      <sue-avatar style="background-color: #f56a00;">
        K
      </sue-avatar>
      <sue-avatar style="background-color: #87d068;">
        <template #icon>
          <User  />
        </template>
      </sue-avatar>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <Hexagon  />
        </template>
      </sue-avatar>
    </sue-avatar-group>
  </div>
</template>
