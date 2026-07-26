<docs lang="zh-CN">
无边框模式。
</docs>

<docs lang="en-US">
Border less.
</docs>

<template>
  <sue-flex gap="4px 0" wrap>
    <sue-tag :bordered="false">
      Tag 1
    </sue-tag>
    <sue-tag :bordered="false">
      Tag 2
    </sue-tag>
    <sue-tag :bordered="false" closable>
      Tag 3
    </sue-tag>
    <sue-tag :bordered="false" closable>
      Tag 4
    </sue-tag>
  </sue-flex>
  <sue-divider />
  <sue-flex gap="4px 0" wrap>
    <sue-tag :bordered="false" color="processing">
      processing
    </sue-tag>
    <sue-tag :bordered="false" color="success">
      success
    </sue-tag>
    <sue-tag :bordered="false" color="error">
      error
    </sue-tag>
    <sue-tag :bordered="false" color="warning">
      warning
    </sue-tag>
    <sue-tag :bordered="false" color="magenta">
      magenta
    </sue-tag>
    <sue-tag :bordered="false" color="red">
      red
    </sue-tag>
    <sue-tag :bordered="false" color="volcano">
      volcano
    </sue-tag>
    <sue-tag :bordered="false" color="orange">
      orange
    </sue-tag>
    <sue-tag :bordered="false" color="gold">
      gold
    </sue-tag>
    <sue-tag :bordered="false" color="lime">
      lime
    </sue-tag>
    <sue-tag :bordered="false" color="green">
      green
    </sue-tag>
    <sue-tag :bordered="false" color="cyan">
      cyan
    </sue-tag>
    <sue-tag :bordered="false" color="blue">
      blue
    </sue-tag>
    <sue-tag :bordered="false" color="geekblue">
      geekblue
    </sue-tag>
    <sue-tag :bordered="false" color="purple">
      purple
    </sue-tag>
  </sue-flex>
</template>
