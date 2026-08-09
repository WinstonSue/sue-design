<script setup lang="ts">
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@sue/design-web-vue'

const tabList = [
  {
    key: 'tab1',
    label: 'tab1',
  },
  {
    key: 'tab2',
    label: 'tab2',
  },
]
</script>

<template>
  <sue-config-provider
    :theme="{
      components: {
        Card: {
          headerBg: '#e6f4ff',
          bodyPaddingSM: '20px 22px',
          headerPaddingSM: 20,
          headerPadding: 18,
          bodyPadding: '24px 26px',
          bodyPaddingLG: '28px 30px',
          headerPaddingLG: 28,
          headerFontSize: 20,
          headerFontSizeSM: 20,
          headerHeight: 60,
          headerHeightSM: 60,
          headerHeightLG: 60,
          actionsBg: '#e6f4ff',
          actionsLiMargin: `2px 0`,
          tabsMarginBottom: 0,
          extraColor: 'rgba(0,0,0,0.25)',
        },
      },
    }"
  >
    <sue-card title="Card title" extra="More" :tab-list="tabList">
      <template #actions>
        <SettingOutlined key="setting" />
        <EditOutlined key="edit" />
        <EllipsisOutlined key="ellipsis" />
      </template>
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
    <sue-card size="small" title="Small size card" style="width: 300px">
      <template #extra>
        <a href="#">More</a>
      </template>
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
    <sue-card size="large" title="Large size card" style="width: 300px">
      <template #extra>
        <a href="#">More</a>
      </template>
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
  </sue-config-provider>
</template>
