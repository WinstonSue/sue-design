<docs lang="zh-CN">
设置 `disabled` 属性后，标签将不可用。
</docs>

<docs lang="en-US">
Set the `disabled` property to make the tag unusable.
</docs>

<script setup lang="ts">
import { CheckCircleOutlined, CloseCircleOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { ref } from 'vue'

const selectedTags = ref<string[]>(['Books'])
function handleClose(tagName: string) {
  console.log(`Tag ${tagName} closed`)
  message.info(`Tag ${tagName} closed`)
};
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-flex gap="small" wrap>
      <yc-tag disabled>
        Basic Tag
      </yc-tag>
      <yc-tag disabled>
        <a href="https://ant.design">Link Tag</a>
      </yc-tag>
      <yc-tag disabled href="https://ant.design">
        Href Tag
      </yc-tag>
      <yc-tag disabled color="success">
        Icon Tag
        <template #icon>
          <CheckCircleOutlined />
        </template>
      </yc-tag>
    </yc-flex>
  </yc-flex>

  <yc-flex gap="small" wrap>
    <yc-tag disabled color="red">
      Preset Color Red
    </yc-tag>
    <yc-tag disabled color="#f50">
      Custom Color #f50 Outlined
    </yc-tag>
    <yc-tag disabled color="#f50" variant="solid">
      Custom Color #f50 Filled
    </yc-tag>
    <yc-tag disabled color="#f50" variant="filled">
      Custom Color #f50 Borderless
    </yc-tag>
    <yc-tag disabled color="success">
      Preset Status Success
    </yc-tag>
  </yc-flex>

  <yc-flex gap="small" wrap>
    <template v-for="tag in ['Books', 'Movies', 'Music']" :key="tag">
      <yc-checkable-tag :checked="selectedTags.includes(tag)" disabled :value="selectedTags.includes(tag)">
        {{ tag }}
      </yc-checkable-tag>
    </template>
  </yc-flex>

  <yc-flex gap="small" wrap>
    <yc-tag disabled closable @close="() => handleClose('Closable')">
      Closable Tag
    </yc-tag>
    <yc-tag disabled closable color="success" @close="() => handleClose('Closable Success')">
      Closable with Icon
      <template #icon>
        <CheckCircleOutlined />
      </template>
    </yc-tag>
    <yc-tag disabled closable>
      Closable with Custom Icon
      <template #closeIcon>
        <CloseCircleOutlined />
      </template>
    </yc-tag>
  </yc-flex>

  <yc-flex gap="small" wrap>
    <yc-tag disabled variant="filled">
      Borderless Basic
    </yc-tag>
    <yc-tag disabled variant="filled" color="success">
      Borderless with Icon
      <template #icon>
        <CheckCircleOutlined />
      </template>
    </yc-tag>
    <yc-tag disabled variant="filled" closable @close="() => handleClose('Borderless Closable')">
      Borderless Closable
    </yc-tag>
  </yc-flex>
</template>
