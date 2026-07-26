<docs lang="zh-CN">
头像组合展现。
</docs>

<docs lang="en-US">
Avatar group display.
</docs>

<script setup lang="ts">
import { AntDesignOutlined, UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <div>
    <yc-avatar-group>
      <yc-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=1" />
      <a href="https://ant.design">
        <yc-avatar style="background-color: #f56a00;">
          K
        </yc-avatar>
      </a>
      <yc-tooltip title="Ant User" placement="top">
        <yc-avatar style="background-color: #87d068;">
          <template #icon>
            <UserOutlined />
          </template>
        </yc-avatar>
      </yc-tooltip>
      <yc-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </yc-avatar>
    </yc-avatar-group>
    <yc-divider />
    <yc-avatar-group
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf' },
      }"
    >
      <yc-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=2" />
      <yc-avatar style="background-color: #f56a00;">
        K
      </yc-avatar>
      <yc-tooltip title="Ant User" placement="top">
        <yc-avatar style="background-color: #87d068;">
          <template #icon>
            <UserOutlined />
          </template>
        </yc-avatar>
      </yc-tooltip>
      <yc-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </yc-avatar>
    </yc-avatar-group>
    <yc-divider />
    <yc-avatar-group
      size="large"
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf' },
      }"
    >
      <yc-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=3" />
      <yc-avatar style="background-color: #f56a00;">
        K
      </yc-avatar>
      <yc-tooltip title="Ant User" placement="top">
        <yc-avatar style="background-color: #87d068;">
          <template #icon>
            <UserOutlined />
          </template>
        </yc-avatar>
      </yc-tooltip>
      <yc-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </yc-avatar>
    </yc-avatar-group>
    <yc-divider />
    <yc-avatar-group
      size="large"
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf', cursor: 'pointer' },
        popover: { trigger: 'click' },
      }"
    >
      <yc-avatar src="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png" />
      <yc-avatar style="background-color: #f56a00;">
        K
      </yc-avatar>
      <yc-tooltip title="Ant User" placement="top">
        <yc-avatar style="background-color: #87d068;">
          <template #icon>
            <UserOutlined />
          </template>
        </yc-avatar>
      </yc-tooltip>
      <yc-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </yc-avatar>
    </yc-avatar-group>
    <yc-divider />
    <yc-avatar-group shape="square">
      <yc-avatar style="background-color: #fde3cf;">
        A
      </yc-avatar>
      <yc-avatar style="background-color: #f56a00;">
        K
      </yc-avatar>
      <yc-avatar style="background-color: #87d068;">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
      <yc-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </yc-avatar>
    </yc-avatar-group>
  </div>
</template>
