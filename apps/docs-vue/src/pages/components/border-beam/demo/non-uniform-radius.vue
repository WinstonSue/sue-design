<docs lang="zh-CN">
对于裁剪容器或非规则圆角，可以通过 `outset` 控制流光层的外扩距离。设为 `0` 时，流光层完全贴合容器边界。
</docs>

<docs lang="en-US">
For clipped containers or non-uniform radii, the `outset` prop controls how far the beam sits outside the container edge. Set it to `0` to align the beam exactly with the container border.
</docs>

<template>
  <div :style="{ width: '360px' }">
    <sue-border-beam :outset="0">
      <sue-card
        title="Activity stream"
        :style="{ borderRadius: '20px 20px 0 0', overflow: 'hidden' }"
        :styles="{ body: { display: 'flex', flexDirection: 'column', gap: '16px' } }"
      >
        <sue-editable-text type="secondary">
          Use a multi-value <code>border-radius</code> like <code>20px 20px 0 0</code> to keep the beam aligned with non-uniform corners.
        </sue-editable-text>
        <sue-flex align="center" justify="space-between">
          <sue-editable-text strong>
            12 running jobs
          </sue-editable-text>
          <sue-button type="primary">
            View queue
          </sue-button>
        </sue-flex>
      </sue-card>
    </sue-border-beam>
  </div>
</template>
