<docs lang="zh-CN">
无边框模式。
</docs>

<docs lang="en-US">
Border less.
</docs>

<template>
  <yc-flex gap="4px 0" wrap>
    <yc-tag :bordered="false">
      Tag 1
    </yc-tag>
    <yc-tag :bordered="false">
      Tag 2
    </yc-tag>
    <yc-tag :bordered="false" closable>
      Tag 3
    </yc-tag>
    <yc-tag :bordered="false" closable>
      Tag 4
    </yc-tag>
  </yc-flex>
  <yc-divider />
  <yc-flex gap="4px 0" wrap>
    <yc-tag :bordered="false" color="processing">
      processing
    </yc-tag>
    <yc-tag :bordered="false" color="success">
      success
    </yc-tag>
    <yc-tag :bordered="false" color="error">
      error
    </yc-tag>
    <yc-tag :bordered="false" color="warning">
      warning
    </yc-tag>
    <yc-tag :bordered="false" color="magenta">
      magenta
    </yc-tag>
    <yc-tag :bordered="false" color="red">
      red
    </yc-tag>
    <yc-tag :bordered="false" color="volcano">
      volcano
    </yc-tag>
    <yc-tag :bordered="false" color="orange">
      orange
    </yc-tag>
    <yc-tag :bordered="false" color="gold">
      gold
    </yc-tag>
    <yc-tag :bordered="false" color="lime">
      lime
    </yc-tag>
    <yc-tag :bordered="false" color="green">
      green
    </yc-tag>
    <yc-tag :bordered="false" color="cyan">
      cyan
    </yc-tag>
    <yc-tag :bordered="false" color="blue">
      blue
    </yc-tag>
    <yc-tag :bordered="false" color="geekblue">
      geekblue
    </yc-tag>
    <yc-tag :bordered="false" color="purple">
      purple
    </yc-tag>
  </yc-flex>
</template>
