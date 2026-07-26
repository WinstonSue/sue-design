<docs lang="zh-CN">
在浮层中加入额外的页脚，以满足某些定制信息的需求。
</docs>

<docs lang="en-US">
Render extra footer in panel for customized requirements.
</docs>

<template>
  <sue-space vertical :size="12">
    <sue-date-picker>
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-date-picker>
    <sue-date-picker show-time>
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-date-picker>
    <sue-range-picker>
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-range-picker>
    <sue-range-picker show-time>
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-range-picker>
    <sue-date-picker picker="month">
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-date-picker>
  </sue-space>
</template>
