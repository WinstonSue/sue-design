<script setup lang="ts">
defineOptions({ inheritAttrs: false })

defineProps<{
  pure?: boolean
  value: 1 | 2
  tooltip1?: string
  tooltip2?: string
}>()
const emit = defineEmits<{
  click: [value: 1 | 2]
}>()
</script>

<template>
  <sue-tooltip :title="value === 1 ? tooltip1 : tooltip2">
    <sue-button v-bind="$attrs" type="text" class="sue-switch-btn" @click="emit('click', value === 1 ? 2 : 1)">
      <div class="btn-inner">
        <template v-if="pure">
          <template v-if="value === 1">
            <slot name="label1" />
          </template>
          <template v-else>
            <slot name="label2" />
          </template>
        </template>
        <template v-else>
          <div class="inner-div">
            <span class="label-style" :class="value === 1 ? 'label1-style' : 'label2-style'">
              <slot name="label1" />
            </span>
            <span class="label-style" :class="value === 1 ? 'label2-style' : 'label1-style'">
              <slot name="label2" />
            </span>
          </div>
        </template>
      </div>
    </sue-button>
  </sue-tooltip>
</template>

<style scoped>
.sue-switch-btn {
  --base-size: 1.2em;
  @apply w-[var(--sue-control-height)];
  .btn-inner {
    transition: all 0.3s;
    display: flex;
  }

  img {
    width: var(--base-size);
    height: var(--base-size);
  }

  .inner-div {
    position: relative;
    width: var(--base-size);
    height: var(--base-size);
  }

  .label-style {
    position: absolute;
    font-size: var(--base-size);
    line-height: 1;
    @apply border-1 border-solid sue-border-text sue-color-text;
  }

  .label1-style {
    inset-inline-start: -5%;
    top: 0;
    z-index: 1;
    @apply sue-bg-text sue-color-container;
    transform: scale(0.7);
    transform-origin: 0 0;
  }

  .label2-style {
    inset-inline-end: -5%;
    bottom: 0;
    z-index: 0;
    transform: scale(0.5);
    transform-origin: 100% 100%;
  }
}
</style>
