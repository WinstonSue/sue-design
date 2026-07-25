<docs lang="zh-CN">
位置有十二个方向。如需箭头指向目标元素中心，可以设置 `arrow` 并指定 `pointAtCenter: true`。
</docs>

<docs lang="en-US">
There are 12 `placement` options available. Set `arrow` with `pointAtCenter: true` if you want the arrow to point at the center of target.
</docs>

<script setup lang="ts">
const title = 'Are you sure to delete this task?'
const description = 'Delete the task'
const buttonWidth = 80
</script>

<template>
  <yc-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <yc-flex vertical justify="center" align="center" class="demo">
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-popconfirm
          placement="topLeft"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <yc-button>TL</yc-button>
        </yc-popconfirm>
        <yc-popconfirm
          placement="top"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <yc-button>Top</yc-button>
        </yc-popconfirm>
        <yc-popconfirm
          placement="topRight"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <yc-button>TR</yc-button>
        </yc-popconfirm>
      </yc-flex>
      <yc-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <yc-flex align="center" vertical>
          <yc-popconfirm
            placement="leftTop"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <yc-button>LT</yc-button>
          </yc-popconfirm>
          <yc-popconfirm
            placement="left"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <yc-button>Left</yc-button>
          </yc-popconfirm>
          <yc-popconfirm
            placement="leftBottom"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <yc-button>LB</yc-button>
          </yc-popconfirm>
        </yc-flex>
        <yc-flex align="center" vertical>
          <yc-popconfirm
            placement="rightTop"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <yc-button>RT</yc-button>
          </yc-popconfirm>
          <yc-popconfirm
            placement="right"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <yc-button>Right</yc-button>
          </yc-popconfirm>
          <yc-popconfirm
            placement="rightBottom"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <yc-button>RB</yc-button>
          </yc-popconfirm>
        </yc-flex>
      </yc-flex>
      <yc-flex justify="center" align="center" style="white-space: nowrap">
        <yc-popconfirm
          placement="bottomLeft"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <yc-button>BL</yc-button>
        </yc-popconfirm>
        <yc-popconfirm
          placement="bottom"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <yc-button>Bottom</yc-button>
        </yc-popconfirm>
        <yc-popconfirm
          placement="bottomRight"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <yc-button>BR</yc-button>
        </yc-popconfirm>
      </yc-flex>
    </yc-flex>
  </yc-config-provider>
</template>
