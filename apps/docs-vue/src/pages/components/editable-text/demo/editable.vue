<docs lang="zh-CN">
提供可编辑的交互能力。
</docs>

<docs lang="en-US">
Makes EditableText editable.
</docs>

<script setup lang="ts">
import { HighlightOutlined } from '@sue/design-web-vue'
import { computed, h, ref } from 'vue'

const editableStr = ref('This is an editable text.')
const editableStrWithSuffix = ref(
  'This is a loooooooooooooooooooooooooooooooong editable text with suffix.',
)
const editableStrWithSuffixStartPart = computed(() => editableStrWithSuffix.value.slice(0, -12))
const editableStrWithSuffixSuffixPart = computed(() => editableStrWithSuffix.value.slice(-12))

const customIconStr = ref('Custom Edit icon and replace tooltip text.')
const clickTriggerStr = ref('Text or icon as trigger - click to start editing.')
const chooseTrigger = ref<('icon' | 'text')[]>(['icon'])
const hideTooltipStr = ref('Hide Edit tooltip.')
const lengthLimitedStr = ref('This is an editable text with limited length.')
const borderedStr = ref('Editable text with bordered textarea.')

function radioToState(input: string): ('icon' | 'text')[] {
  switch (input) {
    case 'text':
      return ['text']
    case 'both':
      return ['icon', 'text']
    case 'icon':
      return ['icon']
    default:
      return ['icon']
  }
}

const stateToRadio = computed<string>(() => {
  if (chooseTrigger.value.includes('text')) {
    return chooseTrigger.value.includes('icon') ? 'both' : 'text'
  }
  return 'icon'
})

function onRadioChange(e: any) {
  chooseTrigger.value = radioToState(e.target.value)
}
</script>

<template>
  <yc-editable-paragraph :editable="{ onChange: (val: string) => editableStr = val }">
    {{ editableStr }}
  </yc-editable-paragraph>
  <yc-editable-paragraph
    :editable="{
      onChange: (val: string) => editableStrWithSuffix = val,
      text: editableStrWithSuffix,
    }"
    :ellipsis="{
      suffix: editableStrWithSuffixSuffixPart,
    }"
  >
    {{ editableStrWithSuffixStartPart }}
  </yc-editable-paragraph>
  <yc-editable-paragraph
    :editable="{
      icon: h(HighlightOutlined),
      tooltip: 'click to edit text',
      onChange: (val: string) => customIconStr = val,
    }"
  >
    {{ customIconStr }}
  </yc-editable-paragraph>
  Trigger edit with:
  <yc-radio-group :value="stateToRadio" @change="onRadioChange">
    <yc-radio value="icon">
      icon
    </yc-radio>
    <yc-radio value="text">
      text
    </yc-radio>
    <yc-radio value="both">
      both
    </yc-radio>
  </yc-radio-group>
  <yc-editable-paragraph
    :editable="{
      tooltip: 'click to edit text',
      onChange: (val: string) => clickTriggerStr = val,
      triggerType: chooseTrigger,
    }"
  >
    {{ clickTriggerStr }}
  </yc-editable-paragraph>
  <yc-editable-paragraph :editable="{ tooltip: false, onChange: (val: string) => hideTooltipStr = val }">
    {{ hideTooltipStr }}
  </yc-editable-paragraph>
  <yc-editable-paragraph
    :editable="{
      onChange: (val: string) => lengthLimitedStr = val,
      maxLength: 50,
      autoSize: { maxRows: 5, minRows: 3 },
    }"
  >
    {{ lengthLimitedStr }}
  </yc-editable-paragraph>
  <yc-editable-paragraph
    :editable="{
      bordered: true,
      onChange: (val: string) => borderedStr = val,
    }"
  >
    {{ borderedStr }}
  </yc-editable-paragraph>
  <yc-editable-text editable :level="1" :style="{ margin: 0 }">
    h1. Antdv Next
  </yc-editable-text>
  <yc-editable-text editable :level="2" :style="{ margin: 0 }">
    h2. Antdv Next
  </yc-editable-text>
  <yc-editable-text editable :level="3" :style="{ margin: 0 }">
    h3. Antdv Next
  </yc-editable-text>
  <yc-editable-text editable :level="4" :style="{ margin: 0 }">
    h4. Antdv Next
  </yc-editable-text>
  <yc-editable-text editable :level="5" :style="{ margin: 0 }">
    h5. Antdv Next
  </yc-editable-text>
</template>
