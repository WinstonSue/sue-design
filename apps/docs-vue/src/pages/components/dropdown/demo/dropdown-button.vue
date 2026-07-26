<docs lang="zh-CN">
左边是按钮，右边是额外的相关功能菜单。可设置 `icon` 属性来修改右边的图标。
</docs>

<docs lang="en-US">
A button is on the left, and a related functional menu is on the right. You can set the icon property to modify the icon of right.
</docs>

<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined, EllipsisOutlined, UserOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function handleButtonClick(e: MouseEvent) {
  messageApi.info('Click on left button.')
  console.log('click left button', e)
}

function handleMenuClick(e: any) {
  messageApi.info('Click on menu item.')
  console.log('click', e)
}

const items: MenuItemType[] = [
  {
    label: '1st menu item',
    key: '1',
    icon: UserOutlined,
  },
  {
    label: '2nd menu item',
    key: '2',
    icon: UserOutlined,
  },
  {
    label: '3rd menu item',
    key: '3',
    icon: UserOutlined,
    danger: true,
  },
  {
    label: '4rd menu item',
    key: '4',
    icon: UserOutlined,
    danger: true,
    disabled: true,
  },
]

const menuProps = {
  items,
  onClick: handleMenuClick,
}
</script>

<template>
  <ContextHolder />
  <yc-space wrap>
    <yc-space-compact>
      <yc-button @click="handleButtonClick">
        Dropdown
      </yc-button>
      <yc-dropdown :menu="menuProps" placement="bottomRight">
        <yc-button>
          <template #icon>
            <EllipsisOutlined />
          </template>
        </yc-button>
      </yc-dropdown>
    </yc-space-compact>

    <yc-space-compact>
      <yc-button @click="handleButtonClick">
        Dropdown
      </yc-button>
      <yc-dropdown :menu="menuProps" placement="bottomRight">
        <yc-button>
          <template #icon>
            <UserOutlined />
          </template>
        </yc-button>
      </yc-dropdown>
    </yc-space-compact>

    <yc-space-compact>
      <yc-button disabled @click="handleButtonClick">
        Dropdown
      </yc-button>
      <yc-dropdown :menu="menuProps" placement="bottomRight" disabled>
        <yc-button disabled>
          <template #icon>
            <EllipsisOutlined />
          </template>
        </yc-button>
      </yc-dropdown>
    </yc-space-compact>

    <yc-space-compact>
      <yc-tooltip title="tooltip">
        <yc-button @click="handleButtonClick">
          With Tooltip
        </yc-button>
      </yc-tooltip>
      <yc-dropdown :menu="menuProps" placement="bottomRight">
        <yc-button loading />
      </yc-dropdown>
    </yc-space-compact>

    <yc-dropdown :menu="menuProps">
      <yc-button icon-placement="end" @click="handleButtonClick">
        <template #icon>
          <DownOutlined />
        </template>
        Button
      </yc-button>
    </yc-dropdown>

    <yc-space-compact>
      <yc-button danger @click="handleButtonClick">
        Danger
      </yc-button>
      <yc-dropdown :menu="menuProps" placement="bottomRight">
        <yc-button danger>
          <template #icon>
            <EllipsisOutlined />
          </template>
        </yc-button>
      </yc-dropdown>
    </yc-space-compact>
  </yc-space>
</template>
