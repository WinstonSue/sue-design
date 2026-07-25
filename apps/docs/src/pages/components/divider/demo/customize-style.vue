<docs lang="zh-CN">
自定义分割线的样式。
</docs>

<docs lang="en-US">
Customize the style of the divider.
</docs>

<template>
  <yc-divider :style="{ borderWidth: '2px', borderColor: '#7cb305' }" />
  <yc-divider :style="{ borderColor: '#7cb305' }" dashed />
  <yc-divider :style="{ borderColor: '#7cb305' }" dashed>
    Text
  </yc-divider>
  <yc-divider type="vertical" :style="{ height: '60px', borderColor: '#7cb305' }" />
  <yc-divider type="vertical" :style="{ height: '60px', borderColor: '#7cb305' }" dashed />

  <div :style="{ display: 'flex', flexDirection: 'column', height: '50px', boxShadow: '0 0 1px red' }">
    <yc-divider :style="{ background: 'rgba(0,255,0,0.05)' }" title-placement="left">
      Text
    </yc-divider>
  </div>
</template>
