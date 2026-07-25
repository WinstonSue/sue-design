<docs lang="zh-CN">
在浮层中加入额外的页脚，以满足某些定制信息的需求。
</docs>

<docs lang="en-US">
Render extra footer in panel for customized requirements.
</docs>

<template>
  <yc-space vertical :size="12">
    <yc-date-picker>
      <template #renderExtraFooter>
        extra footer
      </template>
    </yc-date-picker>
    <yc-date-picker show-time>
      <template #renderExtraFooter>
        extra footer
      </template>
    </yc-date-picker>
    <yc-range-picker>
      <template #renderExtraFooter>
        extra footer
      </template>
    </yc-range-picker>
    <yc-range-picker show-time>
      <template #renderExtraFooter>
        extra footer
      </template>
    </yc-range-picker>
    <yc-date-picker picker="month">
      <template #renderExtraFooter>
        extra footer
      </template>
    </yc-date-picker>
  </yc-space>
</template>
