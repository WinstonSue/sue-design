<script setup lang="ts">
import { theme } from '@sue/design-web-vue'

const props = defineProps<{
  id?: string
  title?: string
  titleColor?: string
  description?: string
  background?: string
  collapse?: boolean
  backgroundPrefetchList?: string[]
}>()

const { token } = theme.useToken()
</script>

<template>
  <div
    class="antdv-home-group-container"
    :style="props.background?.startsWith('https')
      ? { backgroundImage: `url(${props.background})` }
      : { backgroundColor: props.background }"
  >
    <div class="antdv-home-group-decoration-container">
      <slot name="decoration" />
    </div>

    <div
      class="antdv-home-group-mask-layer"
      :style="{ paddingBlock: `${token?.marginFarSM ?? 80}px` }"
    >
      <div class="antdv-home-group-typography-wrapper text-center">
        <sue-editable-text
          :id="id"
          :level="1"
          :style="{
            fontWeight: 900,
            color: titleColor,
            margin: 0,
            fontSize: `${token?.fontSizeHeading1}px`,
          }"
        >
          {{ title }}
        </sue-editable-text>
        <sue-editable-paragraph
          :style="{
            color: titleColor,
            marginBottom: `${token?.marginFarXS ?? 48}px`,
          }"
        >
          {{ description }}
        </sue-editable-paragraph>
      </div>

      <div :class="{ 'antdv-home-group-margin-style': !collapse }">
        <div v-if="$slots.default">
          <slot />
        </div>
        <div v-else class="antdv-home-group-without-children" />
      </div>
    </div>
  </div>
</template>

<style>
.antdv-home-group-container {
  position: relative;
  transition: all var(--sue-motion-duration-slow);
  background-size: cover;
  background-position: 50% 0%;
  background-repeat: no-repeat;
}

.antdv-home-group-decoration-container {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.antdv-home-group-mask-layer {
  z-index: 1;
  position: relative;
}

.antdv-home-group-typography-wrapper {
  text-align: center;
}

.antdv-home-group-margin-style {
  max-width: 1208px;
  margin-inline: auto;
  box-sizing: border-box;
  padding-inline: var(--sue-margin-xxl);
}

.antdv-home-group-without-children {
  min-height: 300px;
  border-radius: var(--sue-border-radius-lg);
  background-color: #e9e9e9;
}
</style>
