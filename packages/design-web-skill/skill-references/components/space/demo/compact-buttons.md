# Button Compact Mode

## Description (en-US)

Compact button group.

## Source

```vue
<script setup lang="ts">
import {
  CommentOutlined,
  DownloadOutlined,
  EllipsisOutlined,
  HeartOutlined,
  LinkOutlined,
  MailOutlined,
  MobileOutlined,
  ShareAltOutlined,
  StarOutlined,
  WarningOutlined,
} from '@sue/design-web-vue'
import { h } from 'vue'
</script>

<template>
  <yc-space-compact block>
    <yc-tooltip title="Link">
      <yc-button>
        <template #icon>
          <LinkOutlined />
        </template>
      </yc-button>
    </yc-tooltip>
    <yc-tooltip title="Comment">
      <yc-button>
        <template #icon>
          <CommentOutlined />
        </template>
      </yc-button>
    </yc-tooltip>
    <yc-tooltip title="Star">
      <yc-button>
        <template #icon>
          <StarOutlined />
        </template>
      </yc-button>
    </yc-tooltip>
    <yc-tooltip title="Heart">
      <yc-button>
        <template #icon>
          <HeartOutlined />
        </template>
      </yc-button>
    </yc-tooltip>
    <yc-tooltip title="Share">
      <yc-button>
        <template #icon>
          <ShareAltOutlined />
        </template>
      </yc-button>
    </yc-tooltip>
    <yc-tooltip title="Download">
      <yc-button>
        <template #icon>
          <DownloadOutlined />
        </template>
      </yc-button>
    </yc-tooltip>

    <yc-dropdown
      placement="bottomRight" :menu="{
        items: [
          {
            key: '1',
            label: 'Report',
            icon: () => h(WarningOutlined),
          },
          {
            key: '2',
            label: 'Mail',
            icon: () => h(MailOutlined),
          },
          {
            key: '3',
            label: 'Mobile',
            icon: () => h(MobileOutlined),
          },
        ],
        onClick: () => console.log('click dropdown'),
      }
      " :trigger="['click']"
    >
      <yc-button>
        <template #icon>
          <EllipsisOutlined />
        </template>
      </yc-button>
    </yc-dropdown>
  </yc-space-compact>

  <br>

  <yc-space-compact block>
    <yc-button type="primary">
      Button 1
    </yc-button>
    <yc-button type="primary">
      Button 2
    </yc-button>
    <yc-button type="primary">
      Button 3
    </yc-button>
    <yc-button type="primary">
      Button 4
    </yc-button>
    <yc-tooltip title="Tooltip">
      <yc-button type="primary" disabled>
        <DownloadOutlined />
      </yc-button>
    </yc-tooltip>
    <yc-tooltip type="primary" title="Tooltip">
      <yc-button>
        <DownloadOutlined />
      </yc-button>
    </yc-tooltip>
  </yc-space-compact>

  <br>

  <yc-space-compact block>
    <yc-button type="primary">
      Button 1
    </yc-button>
    <yc-button type="primary">
      Button 2
    </yc-button>
    <yc-button type="primary">
      Button 3
    </yc-button>
    <yc-tooltip title="Tooltip">
      <yc-button type="primary" disabled>
        <DownloadOutlined />
      </yc-button>
    </yc-tooltip>
    <yc-tooltip type="primary" title="Tooltip">
      <yc-button>
        <DownloadOutlined />
      </yc-button>
    </yc-tooltip>
    <yc-button type="primary">
      Button 4
    </yc-button>

    <yc-dropdown
      placement="bottomRight" :menu="{
        items: [
          {
            key: '1',
            label: '1st item',
          },
          {
            key: '2',
            label: '2nd item',
          },
          {
            key: '3',
            label: '3rd item',
          },
        ],
        onClick: () => console.log('click dropdown'),
      }
      " :trigger="['click']"
    >
      <yc-button type="primary">
        <template #icon>
          <EllipsisOutlined />
        </template>
      </yc-button>
    </yc-dropdown>
  </yc-space-compact>
</template>
```
