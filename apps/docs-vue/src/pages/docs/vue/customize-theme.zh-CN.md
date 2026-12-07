---
title: 定制主题
---

Sue Design 设计规范和技术上支持灵活的样式定制，以满足业务和品牌上多样化的视觉需求，包括但不限于全局样式（主色、圆角、边框）和指定组件的视觉定制。

我们提供了一套全新的定制主题方案。有了 CSS-in-JS 的加持后，动态主题的能力也得到了加强，包括但不限于：

1. 支持动态切换主题；
2. 支持同时存在多个主题；
3. 支持针对某个/某些组件修改主题变量；
4. ...

## 配置主题

我们把影响主题的最小元素称为 **Design Token**。通过修改 Design Token，我们可以呈现出各种各样的主题或者组件。通过在 `ConfigProvider` 中传入 `theme` 属性，可以配置主题。

:::warning
`ConfigProvider` 对 `message.xxx`、`Modal.xxx`、`notification.xxx` 等静态方法不会生效，原因是在这些方法中，@w-sue/design-web-vue 会通过 `render` 动态创建新的 Vue 实体。其 context 与当前代码所在 context 并不相同，因而无法获取 context 信息。

当你需要 context 信息（例如 ConfigProvider 配置的内容）时，可以通过 `Modal.useModal` 方法返回 modal 实体以及 contextHolder 节点，将其插入到你需要获取 context 位置即可。也可通过 [App 包裹组件](/components/app-cn) 简化 useModal 等方法需要手动植入 contextHolder 的问题。
:::

### 修改主题变量

通过 `theme` 中的 `token` 属性，可以修改一些主题变量。部分主题变量会引起其他主题变量的变化，我们把这些主题变量称为 Seed Token。

```stackblitz {title="修改主题变量"}
<template>
  <sue-config-provider
    :theme="{
      token: {
        colorPrimary: '#00b96b',
        borderRadius: 2,
        colorBgContainer: '#f6ffed',
      },
    }"
  >
    <sue-space>
      <sue-button type="primary">Primary</sue-button>
      <sue-button>Default</sue-button>
    </sue-space>
  </sue-config-provider>
</template>
```

### 间距预设与全局 Token {#spacing-presets}

部分布局类 API 会使用 `small`、`middle`、`large` 作为间距预设。这些预设对应全局 Alias Token，可通过 `ConfigProvider` 的 `theme.token` 配置。

| 预设值 | 全局 Token |
| --- | --- |
| `small` | `paddingXS` |
| `middle` | `padding` |
| `large` | `paddingLG` |

### 使用预设算法

通过修改算法可以快速生成风格迥异的主题，我们默认提供三套预设算法，分别是:

- 默认算法 `theme.defaultAlgorithm`
- 暗色算法 `theme.darkAlgorithm`
- 紧凑算法 `theme.compactAlgorithm`

你可以通过 `theme` 中的 `algorithm` 属性来切换算法，并且支持配置多种算法，将会依次生效。

```stackblitz {title="使用预设算法"}
<template>
  <sue-config-provider
    :theme="{
      algorithm: theme.darkAlgorithm,
      // 或者组合算法：
      // algorithm: [theme.darkAlgorithm, theme.compactAlgorithm],
    }"
  >
    <sue-space>
      <sue-input placeholder="Please Input" />
      <sue-button type="primary">Submit</sue-button>
    </sue-space>
  </sue-config-provider>
</template>

<script setup lang="ts">
import { theme } from '@w-sue/design-web-vue'
</script>
```

### 修改组件变量

除了整体的 Design Token，各个组件也会开放自己的 Component Token 来实现针对组件的样式定制能力，不同的组件之间不会相互影响。同样地，也可以通过这种方式来覆盖组件的其他 Design Token。

:::info 组件级别的主题算法
默认情况下，所有组件变量都仅仅是覆盖，不会基于 Seed Token 计算派生变量。

在 `>= 1.0.0` 版本中，组件变量支持传入 `algorithm` 属性，可以开启派生计算或者传入其他算法。
:::

```stackblitz {title="修改组件变量"}
<template>
  <sue-config-provider
    :theme="{
      components: {
        Button: {
          colorPrimary: '#00b96b',
          algorithm: true,
        },
        Input: {
          colorPrimary: '#eb2f96',
          algorithm: true,
        },
      },
    }"
  >
    <sue-space>
      <div style="font-size: 14px">开启算法：</div>
      <sue-input placeholder="Please Input" />
      <sue-button type="primary">Submit</sue-button>
    </sue-space>
  </sue-config-provider>

  <sue-divider />

  <sue-config-provider
    :theme="{
      components: {
        Button: {
          colorPrimary: '#00b96b',
        },
        Input: {
          colorPrimary: '#eb2f96',
        },
      },
    }"
  >
    <sue-space>
      <div style="font-size: 14px">禁用算法：</div>
      <sue-input placeholder="Please Input" />
      <sue-button type="primary">Submit</sue-button>
    </sue-space>
  </sue-config-provider>
</template>
```

### 禁用动画

@w-sue/design-web-vue 默认内置了一些组件交互动效让企业级页面更加富有细节，在一些极端场景可能会影响页面交互性能，如需关闭动画可以 `token` 中的 `motion` 修改为 `false`：

```stackblitz {title="禁用动画"}
<template>
  <sue-row :gutter="[24, 24]">
    <sue-col :span="24">
      <sue-flex gap="small">
        <sue-checkbox :checked="checked">Checkbox</sue-checkbox>
        <sue-radio :checked="checked">Radio</sue-radio>
        <sue-switch :checked="checked" />
      </sue-flex>
    </sue-col>

    <sue-col :span="24">
      <sue-config-provider :theme="{ token: { motion: false } }">
        <sue-flex gap="small">
          <sue-checkbox :checked="checked">Checkbox</sue-checkbox>
          <sue-radio :checked="checked">Radio</sue-radio>
          <sue-switch :checked="checked" />
        </sue-flex>
      </sue-config-provider>
    </sue-col>
  </sue-row>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const checked = ref(false)

let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  timer = setInterval(() => {
    checked.value = !checked.value
  }, 500)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>
```

## 进阶使用

### 零运行时 zeroRuntime {#zero-runtime}

我们提供了 `zeroRuntime` 模式来进一步提升应用性能。开启后，Sue Design 将不再在运行时生成组件样式，所以需要自行引入样式文件。

:::warning 注意
此配置为静态配置，无法通过 `ConfigProvider` 动态配置！
:::

在`main.ts`中导入样式文件：

```ts
import '@w-sue/design-spec/reset.css'
import '@w-sue/design-web-vue/dist/sue.css'
```

在`App.vue`中配置主题：
```vue
<template>
  <sue-config-provider :theme="{ zeroRuntime: true }">
    <MyApp />
  </sue-config-provider>
</template>
```

`@w-sue/design-spec/reset.css` 提供全局 reset；`@w-sue/design-web-vue/dist/sue.css` 包含所有组件样式，但不包含 hashed class。发布时 `sue.css` 已经包在 `@layer sue` 里，引入时不要再写 `layer(sue)`。

### 动态切换

动态切换主题对用户来说是非常简单的，你可以在任何时候通过 `ConfigProvider` 的 `theme` 属性来动态切换主题，而不需要任何额外配置。

```stackblitz {title="动态切换主题"}
<template>
  <sue-color-picker
    show-text
    v-model:value="primary"
  />
  <sue-divider />
  <sue-config-provider
    :theme="{
      token: {
        colorPrimary: typeof primary === 'string' ? primary : primary?.toHexString()
      },
    }"
  >
    <sue-space>
      <sue-input placeholder="Please Input" />
      <sue-button type="primary">Submit</sue-button>
    </sue-space>
  </sue-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const primary = ref('#1677ff')
</script>
```

### 局部主题（嵌套主题）

可以嵌套使用 `ConfigProvider` 来实现局部主题的更换。在子主题中未被改变的 Design Token 将会继承父主题。

```stackblitz {title="局部主题"}
<template>
  <sue-config-provider
    :theme="{
      token: {
        colorPrimary: '#1677ff',
      },
    }"
  >
    <sue-space>
      <sue-button type="primary">Theme 1</sue-button>

      <sue-config-provider
        :theme="{
          token: {
            colorPrimary: '#00b96b',
          },
        }"
      >
        <sue-button type="primary">Theme 2</sue-button>
      </sue-config-provider>
    </sue-space>
  </sue-config-provider>
</template>

```

### 使用 Design Token

如果你希望使用当前主题下的 Design Token，我们提供了 `useToken` 这个 hook 来获取 Design Token。

```stackblitz {title="使用 Design Token"}
<template>
  <div
    :style="{
      backgroundColor: token.colorPrimaryBg,
      padding: token.padding + 'px',
      borderRadius: token.borderRadius + 'px',
      color: token.colorPrimaryText,
      fontSize: token.fontSize + 'px',
    }"
  >
    使用 Design Token
  </div>
</template>

<script setup lang="ts">
import { theme } from '@w-sue/design-web-vue' // 或 @w-sue/design-web-vue

const { useToken } = theme
const { token } = useToken()
</script>
```

### 静态消费（如 原子化CSS）

正常情况下我们推荐使用原子化的方式来消费Design Token，我们提供了`unocss`的插件，可以让你更简单的使用Design Token。

#### 安装

```shell
npm install -D @w-sue/design-web-vue/unocss

# 或者
pnpm add -D @w-sue/design-web-vue/unocss

```

#### 配置

在`uno.config.ts`中引入插件：
```ts
import { presetAntd } from '@w-sue/design-web-vue/unocss'

export default defineConfig({
  presets: [
    presetAntd(),
  ]
})
```

#### 使用

请在`vscode`或者`webstorm`中安装`unocss`插件以获得更好的提示。

默认我们在`unocss`的基础上增加了一些配置，如果你为了区分`unocss`和`@w-sue/design-web-vue`的token，可以使用`a-`前缀来使用类名:

```vue
<template>
  <div class="sue-c-primary">
    使用 Design Token 原子化 CSS
  </div>
  <div class="c-primary">
    使用 Design Token 原子化 CSS（无前缀）
  </div>
</template>
```

这两种用法我们都支持，由于我们在插件中提供了补全，所以这里我们不再赘述。

## 基本概念

在 Design Token 中我们提供了一套更加贴合设计的三层结构，将 Design Token 拆解为 Seed Token、Map Token 和 Alias Token 三部分。这三组 Token 并不是简单的分组，而是一个三层的派生关系，由 Seed Token 派生 Map Token，再由 Map Token 派生 Alias Token。在大部分情况下，使用 Seed Token 就可以满足定制主题的需要。但如果您需要更高程度的主题定制，您需要了解 Sue Design 中 Design Token 的生命周期。

### 演变过程

![token](https://gw.alipayobjects.com/mdn/rms_08e378/afts/img/A*uF3kTrY4InUAAAAAAAAAAAAAARQnAQ)

### 基础变量（Seed Token）

Seed Token 意味着所有设计意图的起源。比如我们可以通过改变 `colorPrimary` 来改变主题色，Sue Design 内部的算法会自动的根据 Seed Token 计算出对应的一系列颜色并应用：

```tsx
const theme = {
  token: {
    colorPrimary: '#1890ff',
  },
}
```

### 梯度变量（Map Token）

Map Token 是基于 Seed 派生的梯度变量。定制 Map Token 推荐通过 `theme.algorithm` 来实现，这样可以保证 Map Token 之间的梯度关系。也可以通过 `theme.token` 覆盖，用于单独修改一些 map token 的值。

```tsx
const theme = {
  token: {
    colorPrimaryBg: '#e6f7ff',
  },
}
```

### 别名变量（Alias Token）

Alias Token 用于批量控制某些共性组件的样式，基本上是 Map Token 别名，或者特殊处理过的 Map Token。

```tsx
const theme = {
  token: {
    colorLink: '#1890ff',
  },
}
```

### 基本算法（algorithm)

基本算法用于将 Seed Token 展开为 Map Token，比如由一个基本色算出一个梯度色板，或者由一个基本的圆角算出各种大小的圆角。算法可以单独使用，也可以任意地组合使用，比如可以将暗色算法和紧凑算法组合使用，得到一个暗色和紧凑相结合的主题。

```tsx
import { theme } from '@w-sue/design-web-vue'

const { darkAlgorithm, compactAlgorithm } = theme

const theme = {
  algorithm: [darkAlgorithm, compactAlgorithm],
}
```

## API

### Theme

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- |----|
| token | 用于修改 Design Token | `AliasToken` | - |    |
| inherit | 继承上层 ConfigProvider 中配置的主题。 | boolean | true |    |
| algorithm | 用于修改 Seed Token 到 Map Token 的算法 | `(token: SeedToken) => MapToken` \| `((token: SeedToken) => MapToken)[]` | `defaultAlgorithm` |    |
| components | 用于修改各个组件的 Component Token 以及覆盖该组件消费的 Alias Token | `ComponentsConfig` | - |    |
| cssVar | CSS 变量配置 | [cssVar](#css-var) | - |    |
| hashed | 将样式添加至 hash className 上 | boolean | true |    |
| zeroRuntime | 开启零运行时模式，不会在运行时产生样式，需要手动引入 CSS 文件 | boolean | true | -  |

### ComponentsConfig

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `Component` (可以是任意 Sue Design 组件名，如 `Button`) | 用于修改 Component Token 以及覆盖该组件消费的 Alias Token | `ComponentToken & AliasToken & { algorithm: boolean \| (token: SeedToken) => MapToken` \| `((token: SeedToken) => MapToken)[]}` | - |

> 组件级别的 `algorithm` 默认为 `false`，此时组件 Token 仅仅会覆盖该组件使用的 token，不会进行派生计算。设置为 `true` 时会继承当前全局算法；也可以和全局的 `algorithm` 一样传入一个或多个算法，这将会针对该组件覆盖全局的算法。

### cssVar {#css-var}

| 属性 | 说明 | 类型 | 默认值              | 版本 |
| --- | --- | --- |------------------| --- |
| prefix | CSS 变量的前缀，默认与 ConfigProvider 上配置的 `prefixCls` 相同 | string | `ant`            |  |
| key | 当前主题的唯一识别 key，默认用 `useId` 填充 | string | `useId` in Vue 3 |  |

### SeedToken

<TokenTable type="seed"></TokenTable>

### MapToken

> 继承所有 SeedToken 的属性

<TokenTable type="map"></TokenTable>

### AliasToken

> 继承所有 SeedToken 和 MapToken 的属性

<TokenTable type="alias"></TokenTable>

## FAQ

### 为什么 `theme` 从 `undefined` 变为对象或者变为 `undefined` 时组件重新 mount 了？

在 ConfigProvider 中我们通过 `DesignTokenContext` 传递 context，`theme` 为 `undefined` 时不会套一层 Provider，所以从无到有或者从有到无时 Vue 的 VirtualDOM 结构变化，导致组件重新 mount。解决方法：将 `undefined` 替换为空对象 `{}` 即可。

## 0.2 视觉默认值与兼容覆盖

Seed / alias / component 的运行时 token 名称不变，新增能力位于 `foundation` 与 `tokens.css`。Sue 蓝、功能色算法、14/22 正文与 28/32/36 控件高度保持不变。

| Token / component | 0.2 default |
| --- | --- |
| borderRadius / SM / LG | 8 / 6 / 10px |
| colorBgLayout (light) | #f9f9f9 |
| colorTextBase (light) | #0d0d0d |
| colorFillSecondary / Tertiary (light) | .08 / .05 |
| colorTextPlaceholder | colorTextTertiary |
| colorBgMask (light / dark) | black .30 / .50 |
| dark Layout / Container / Elevated | #0d0d0d / #181818 / #212121 |
| Button shadows / hover | none / neutral |
| Input / Select hover | colorTextQuaternary |
| dark Menu / Layout navigation | #181818 |
| boxShadow | hairline + soft projection |

### 恢复常用的 0.1 观感

以下覆盖恢复亮色常用值、按钮反馈和旧暗色导航；它是兼容起点。若项目定制过品牌色，请同步调整组件 hover/active 值。

```ts
const legacyTheme = {
  token: {
    borderRadius: 6,
    colorTextBase: '#000',
    colorBgLayout: '#f5f5f5',
    colorFillSecondary: 'rgba(0,0,0,0.06)',
    colorFillTertiary: 'rgba(0,0,0,0.04)',
    colorTextPlaceholder: 'rgba(0,0,0,0.25)',
    controlItemBgHover: 'rgba(0,0,0,0.04)',
    colorBgMask: 'rgba(0,0,0,0.45)',
    motionEaseOutCirc: 'cubic-bezier(0.08, 0.82, 0.17, 1)',
    motionEaseInOutCirc: 'cubic-bezier(0.78, 0.14, 0.15, 0.86)',
    motionEaseInOut: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    boxShadow: '0 6px 16px 0 rgba(0,0,0,0.08), 0 3px 6px -4px rgba(0,0,0,0.12), 0 9px 28px 8px rgba(0,0,0,0.05)',
    boxShadowSecondary: '0 6px 16px 0 rgba(0,0,0,0.08), 0 3px 6px -4px rgba(0,0,0,0.12), 0 9px 28px 8px rgba(0,0,0,0.05)',
    boxShadowTertiary: '0 1px 2px 0 rgba(0,0,0,0.03), 0 1px 6px -1px rgba(0,0,0,0.02), 0 2px 4px 0 rgba(0,0,0,0.02)',
  },
  components: {
    Button: {
      defaultShadow: '0 2px 0 rgba(0,0,0,0.02)',
      primaryShadow: '0 2px 0 rgba(5,145,255,0.1)',
      dangerShadow: '0 2px 0 rgba(255,38,5,0.06)',
      defaultHoverColor: '#4096ff', defaultHoverBorderColor: '#4096ff', defaultHoverBg: '#fff',
      defaultActiveColor: '#0958d9', defaultActiveBorderColor: '#0958d9', defaultActiveBg: '#fff',
      textHoverBg: 'rgba(0,0,0,0.04)',
    },
    Input: { hoverBorderColor: '#4096ff' },
    InputNumber: { hoverBorderColor: '#4096ff' },
    DatePicker: { hoverBorderColor: '#4096ff' },
    TimePicker: { hoverBorderColor: '#4096ff' },
    Mentions: { hoverBorderColor: '#4096ff' },
    Select: { hoverBorderColor: '#4096ff' },
    Segmented: { trackBg: '#f5f5f5' },
    Menu: { darkItemBg: '#001529', darkPopupBg: '#001529', darkSubMenuItemBg: '#000c17' },
    Layout: { headerBg: '#001529', siderBg: '#001529', triggerBg: '#002140' },
  },
}
```

```vue
<ConfigProvider :theme="legacyTheme"><App /></ConfigProvider>
```

暗色恢复旧容器时，可设置 `algorithm: theme.darkAlgorithm`，并覆盖 `colorBgBase: '#000'`、`colorBgLayout: '#000'`、`colorBgContainer: '#141414'`、`colorBgElevated: '#1f1f1f'`、`colorBgSpotlight: '#424242'`、`colorBorder: '#424242'`、`colorBorderSecondary: '#303030'`、`colorBgMask: 'rgba(0,0,0,0.45)'`。若需保留旧白色光晕，显式覆盖各 `boxShadow*`；0.2 的 `colorShadow` 只影响投影，不改变发丝线颜色。

### 自定义 Frame 使用 foundation CSS

```css
@import '@w-sue/design-spec/tokens.css';
.custom-frame {
  background: var(--sue-gray-50);
  border-radius: var(--sue-radius-lg);
  box-shadow: var(--sue-shadow-hairline), var(--sue-elevation-200);
  transition: background var(--sue-motion-basic) var(--sue-motion-move);
}
@media (prefers-reduced-motion: reduce) {
  .custom-frame { transition: none; }
}
```

`--sue-alpha-08` 随主题改变基色；`--sue-alpha-08-opacity` 是无单位透明度。`--sue-control-size-*` / `--sue-control-icon-*` 服务于自定义布局，不改变组件默认高度。

设置 `<html data-theme="dark">` 时必须同时使用 ConfigProvider 的 `darkAlgorithm`；切回 light 时配套 `defaultAlgorithm`。Foundation 固定灰阶供设计工具与 Frame 使用，组件应继续使用语义 alias/component token。自定义 seed 的派生值由运行时算法计算，不会改写固定的 foundation 灰阶。
