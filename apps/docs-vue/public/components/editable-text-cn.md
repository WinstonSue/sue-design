# EditableText

## 何时使用 {#when-to-use}

- 当行内文本或标题需要编辑、复制、省略等交互时使用。
- 当段落内容需要编辑、复制或多行省略等交互时使用。

## 代码演示 {#examples}

### 基本
展示文档样例。
```vue
<script setup lang="ts">
const blockContent = `AntV 是蚂蚁集团全新一代数据可视化解决方案，致力于提供一套简单方便、专业可靠、不限可能的数据可视化最佳实践。得益于丰富的业务场景和用户需求挑战，AntV 经历多年积累与不断打磨，已支撑整个阿里集团内外 20000+ 业务系统，通过了日均千万级 UV 产品的严苛考验。
我们正在基础图表，图分析，图编辑，地理空间可视化，智能可视化等各个可视化的领域耕耘，欢迎同路人一起前行。`
</script>

<template>
  <div>
    <sue-editable-text>Introduction</sue-editable-text>

    <sue-editable-paragraph>
      In the process of internal desktop applications development, many different design specs and
      implementations would be involved, which might cause designers and developers difficulties and
      duplication and reduce the efficiency of development.
    </sue-editable-paragraph>

    <sue-editable-paragraph>
      After massive project practice and summaries, Antdv Next, a design language for background
      applications, is refined by Ant UED Team, which aims to
      <sue-editable-text strong>
        uniform the user interface specs for internal background projects, lower the unnecessary
        cost of design differences and implementation and liberate the resources of design and
        front-end development
      </sue-editable-text>
      .
    </sue-editable-paragraph>

    <sue-editable-text :level="2">
      Guidelines and Resources
    </sue-editable-text>

    <sue-editable-paragraph>
      We supply a series of design principles, practical patterns and high quality design resources
      (<sue-editable-text code>
        Sketch
      </sue-editable-text> and <sue-editable-text code>
        Axure
      </sue-editable-text>), to help people create their product
      prototypes beautifully and efficiently.
    </sue-editable-paragraph>

    <sue-editable-paragraph>
      Press <sue-editable-text keyboard>
        Esc
      </sue-editable-text> to exit...
    </sue-editable-paragraph>

    <sue-divider />

    <sue-editable-text>介绍</sue-editable-text>

    <sue-editable-paragraph>
      蚂蚁的企业级产品是一个庞大且复杂的体系。这类产品不仅量级巨大且功能复杂,而且变动和并发频繁,常常需要设计与开发能够快速的做出响应。同时这类产品中有存在很多类似的页面以及组件,可以通过抽象得到一些稳定且高复用性的内容。
    </sue-editable-paragraph>

    <sue-editable-paragraph>
      随着商业化的趋势,越来越多的企业级产品对更好的用户体验有了进一步的要求。带着这样的一个终极目标,我们(蚂蚁集团体验技术部)经过大量的项目实践和总结,逐步打磨出一个服务于企业级产品的设计体系
      Antdv Next。基于<sue-editable-text mark>
        『确定』和『自然』
      </sue-editable-text>
      的设计价值观,通过模块化的解决方案,降低冗余的生产成本,让设计者专注于
      <sue-editable-text strong>
        更好的用户体验
      </sue-editable-text>。
    </sue-editable-paragraph>

    <sue-editable-text :level="2">
      设计资源
    </sue-editable-text>

    <sue-editable-paragraph>
      我们提供完善的设计原则、最佳实践和设计资源文件(<sue-editable-text code>
        Sketch
      </sue-editable-text> 和
      <sue-editable-text code>
        Axure
      </sue-editable-text>),来帮助业务快速设计出高质量的产品原型。
    </sue-editable-paragraph>

    <sue-editable-paragraph>
      <blockquote>{{ blockContent }}</blockquote>
      <pre>{{ blockContent }}</pre>
    </sue-editable-paragraph>

    <sue-editable-paragraph>
      按<sue-editable-text keyboard>
        Esc
      </sue-editable-text>键退出阅读……
    </sue-editable-paragraph>
  </div>
</template>
```
### 标题级别
展示不同级别的标题。
```vue
<template>
  <div>
    <sue-editable-text :level="1">
      h1. Antdv Next
    </sue-editable-text>
    <sue-editable-text :level="2">
      h2. Antdv Next
    </sue-editable-text>
    <sue-editable-text :level="3">
      h3. Antdv Next
    </sue-editable-text>
    <sue-editable-text :level="4">
      h4. Antdv Next
    </sue-editable-text>
    <sue-editable-text :level="5">
      h5. Antdv Next
    </sue-editable-text>
    <sue-editable-text :level="6">
      h6. Antdv Next
    </sue-editable-text>
  </div>
</template>
```
### 文本样式
内置不同样式的文本。
```vue
<template>
  <sue-space vertical>
    <sue-editable-text>Antdv Next (default)</sue-editable-text>
    <sue-editable-text type="secondary">
      Antdv Next (secondary)
    </sue-editable-text>
    <sue-editable-text type="success">
      Antdv Next (success)
    </sue-editable-text>
    <sue-editable-text type="warning">
      Antdv Next (warning)
    </sue-editable-text>
    <sue-editable-text type="danger">
      Antdv Next (danger)
    </sue-editable-text>
    <sue-editable-text disabled>
      Antdv Next (disabled)
    </sue-editable-text>
    <sue-editable-text mark>
      Antdv Next (mark)
    </sue-editable-text>
    <sue-editable-text code>
      Antdv Next (code)
    </sue-editable-text>
    <sue-editable-text keyboard>
      Antdv Next (keyboard)
    </sue-editable-text>
    <sue-editable-text underline>
      Antdv Next (underline)
    </sue-editable-text>
    <sue-editable-text delete>
      Antdv Next (delete)
    </sue-editable-text>
    <sue-editable-text strong>
      Antdv Next (strong)
    </sue-editable-text>
    <sue-editable-text italic>
      Antdv Next (italic)
    </sue-editable-text>
  </sue-space>
</template>
```
### 可编辑
提供可编辑的交互能力。
```vue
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
  <sue-editable-paragraph :editable="{ onChange: (val: string) => editableStr = val }">
    {{ editableStr }}
  </sue-editable-paragraph>
  <sue-editable-paragraph
    :editable="{
      onChange: (val: string) => editableStrWithSuffix = val,
      text: editableStrWithSuffix,
    }"
    :ellipsis="{
      suffix: editableStrWithSuffixSuffixPart,
    }"
  >
    {{ editableStrWithSuffixStartPart }}
  </sue-editable-paragraph>
  <sue-editable-paragraph
    :editable="{
      icon: h(HighlightOutlined),
      tooltip: 'click to edit text',
      onChange: (val: string) => customIconStr = val,
    }"
  >
    {{ customIconStr }}
  </sue-editable-paragraph>
  Trigger edit with:
  <sue-radio-group :value="stateToRadio" @change="onRadioChange">
    <sue-radio value="icon">
      icon
    </sue-radio>
    <sue-radio value="text">
      text
    </sue-radio>
    <sue-radio value="both">
      both
    </sue-radio>
  </sue-radio-group>
  <sue-editable-paragraph
    :editable="{
      tooltip: 'click to edit text',
      onChange: (val: string) => clickTriggerStr = val,
      triggerType: chooseTrigger,
    }"
  >
    {{ clickTriggerStr }}
  </sue-editable-paragraph>
  <sue-editable-paragraph :editable="{ tooltip: false, onChange: (val: string) => hideTooltipStr = val }">
    {{ hideTooltipStr }}
  </sue-editable-paragraph>
  <sue-editable-paragraph
    :editable="{
      onChange: (val: string) => lengthLimitedStr = val,
      maxLength: 50,
      autoSize: { maxRows: 5, minRows: 3 },
    }"
  >
    {{ lengthLimitedStr }}
  </sue-editable-paragraph>
  <sue-editable-paragraph
    :editable="{
      bordered: true,
      onChange: (val: string) => borderedStr = val,
    }"
  >
    {{ borderedStr }}
  </sue-editable-paragraph>
  <sue-editable-text editable :level="1" :style="{ margin: 0 }">
    h1. Antdv Next
  </sue-editable-text>
  <sue-editable-text editable :level="2" :style="{ margin: 0 }">
    h2. Antdv Next
  </sue-editable-text>
  <sue-editable-text editable :level="3" :style="{ margin: 0 }">
    h3. Antdv Next
  </sue-editable-text>
  <sue-editable-text editable :level="4" :style="{ margin: 0 }">
    h4. Antdv Next
  </sue-editable-text>
  <sue-editable-text editable :level="5" :style="{ margin: 0 }">
    h5. Antdv Next
  </sue-editable-text>
</template>
```
### 可复制
提供可复制的交互能力。
```vue
<script setup lang="ts">
import { SmileFilled, SmileOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const customCopyConfig = {
  icon: [h(SmileOutlined), h(SmileFilled)],
  tooltips: ['click here', 'you clicked!!'],
}

const asyncCopyConfig = {
  text: async (): Promise<string> =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve('Request text')
      }, 500)
    }),
}
</script>

<template>
  <sue-editable-paragraph copyable>
    This is a copyable text.
  </sue-editable-paragraph>
  <sue-editable-paragraph :copyable="{ text: 'Hello, Antdv Next!' }">
    Replace copy text.
  </sue-editable-paragraph>
  <sue-editable-paragraph :copyable="customCopyConfig">
    Custom Copy icon and replace tooltips text.
  </sue-editable-paragraph>
  <sue-editable-paragraph :copyable="{ tooltips: false }">
    Hide Copy tooltips.
  </sue-editable-paragraph>
  <sue-editable-paragraph :copyable="asyncCopyConfig">
    Request copy text.
  </sue-editable-paragraph>
  <sue-editable-text :copyable="{ text: 'text to be copied' }" />
</template>
```
### 省略号
多行文本省略。你可以通过 `tooltip` 属性配置省略展示内容，大量文本时推荐优先使用 `expandable`。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const ellipsis = ref(true)
</script>

<template>
  <sue-switch v-model:checked="ellipsis" />

  <sue-editable-paragraph :ellipsis="ellipsis">
    Antdv Next, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team.
  </sue-editable-paragraph>

  <sue-editable-paragraph :ellipsis="ellipsis ? { rows: 2, expandable: true, symbol: 'more' } : false">
    Antdv Next, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team. Ant
    Design, a design language for background applications, is refined by Ant UED Team.
  </sue-editable-paragraph>

  <sue-editable-text
    :style="ellipsis ? { width: '200px' } : undefined"
    :ellipsis="ellipsis ? { tooltip: 'I am ellipsis now!' } : false"
  >
    Antdv Next, a design language for background applications, is refined by Ant UED Team.
  </sue-editable-text>

  <sue-editable-text
    code
    :style="ellipsis ? { width: '200px' } : undefined"
    :ellipsis="ellipsis ? { tooltip: 'I am ellipsis now!' } : false"
  >
    Antdv Next, a design language for background applications, is refined by Ant UED Team.
  </sue-editable-text>
</template>
```
### 受控省略展开/收起
受控多行文本省略。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const rows = ref(2)
const expanded = ref(false)

const text = 'Antdv Next, a design language for background applications, is refined by Ant UED Team.'.repeat(20)

function handleExpand(_: MouseEvent, info: { expanded: boolean }) {
  expanded.value = info.expanded
}
</script>

<template>
  <sue-flex :gap="16" vertical>
    <sue-flex :gap="16" align="center">
      <sue-switch v-model:checked="expanded" style="flex: none;" />
      <sue-slider v-model:value="rows" :min="1" :max="20" style="flex: auto;" />
    </sue-flex>

    <sue-editable-paragraph
      :ellipsis="{
        rows,
        expandable: 'collapsible',
        expanded,
        onExpand: handleExpand,
      }"
      copyable
    >
      {{ text }}
    </sue-editable-paragraph>
  </sue-flex>
</template>
```
### 省略中间
使用 `ellipsis={{ suffix: ... }}` 可以封装一个从中间省略内容的组件，适合于需要保留文本末位特征的内容。
```vue
<script setup lang="ts">
import { computed } from 'vue'

const suffixCount = 12
const children = 'In the process of internal desktop applications development, many different design specs and implementations would be involved, which might cause designers and developers difficulties and duplication and reduce the efficiency of development.'

const start = computed(() => children.slice(0, children.length - suffixCount))
const suffix = computed(() => children.slice(-suffixCount).trim())
</script>

<template>
  <sue-editable-text style="max-width: 100%;" :ellipsis="{ suffix }">
    {{ start }}
  </sue-editable-text>
</template>
```
### 后缀
添加后缀的省略。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const rows = ref(1)

const article = `To be, or not to be, that is the question: Whether it is nobler in the mind to suffer. The slings and arrows of outrageous fortune Or to take arms against a sea of troubles, And by opposing end them? To die: to sleep; No more; and by a sleep to say we end The heart-ache and the thousand natural shocks That flesh is heir to, 'tis a consummation Devoutly to be wish'd. To die, to sleep To sleep- perchance to dream: ay, there's the rub! For in that sleep of death what dreams may come When we have shuffled off this mortal coil, Must give us pause. There 's the respect That makes calamity of so long life`

function onEllipsis(ellipsis: boolean) {
  console.log('Ellipsis changed:', ellipsis)
}
</script>

<template>
  <div>
    <sue-slider v-model:value="rows" :min="1" :max="10" />
    <sue-editable-paragraph
      :ellipsis="{
        rows,
        expandable: true,
        suffix: '--William Shakespeare',
        onEllipsis,
      }"
      :title="`${article}--William Shakespeare`"
    >
      {{ article }}
    </sue-editable-paragraph>
  </div>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### EditableText {#editable-text}

#### 属性 {#editable-text-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| code | 添加代码样式 | boolean | false | - |
| copyable | 是否可拷贝，为对象时可进行各种自定义 | boolean \| [copyable](#copyable) | false | - |
| delete | 添加删除线样式 | boolean | false | - |
| disabled | 禁用文本 | boolean | false | - |
| editable | 是否可编辑，为对象时可对编辑进行控制 | boolean \| [editable](#editable) | false | - |
| ellipsis | 自动溢出省略，为对象时可设置省略行数、是否可展开、添加后缀等 | boolean \| [ellipsis](#ellipsis) | false | - |
| keyboard | 添加键盘样式 | boolean | false | - |
| level | 标题级别。不传时渲染为 `span`，传入时渲染为 `h1` 至 `h6` | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | - | - |
| mark | 添加标记样式 | boolean | false | - |
| strong | 是否加粗 | boolean | false | - |
| italic | 是否斜体 | boolean | false | - |
| type | 文本类型 | `secondary` \| `success` \| `warning` \| `danger` | - | - |
| underline | 添加下划线样式 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | EditableTextClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | EditableTextStylesType | - | - |

#### 事件 {#editable-text-events}

| 事件 | 说明 | 类型 |
| --- | --- | --- |
| click | 点击时的回调 | (event: MouseEvent) =&gt; void |
| copy | 拷贝成功的回调函数 | (event: MouseEvent) =&gt; void |

### EditableParagraph {#editable-paragraph}

#### 属性 {#editable-paragraph-props}

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| code | 添加代码样式 | boolean | false |
| copyable | 是否可拷贝，为对象时可进行各种自定义 | boolean \| [copyable](#copyable) | false |
| delete | 添加删除线样式 | boolean | false |
| disabled | 禁用文本 | boolean | false |
| editable | 是否可编辑，为对象时可对编辑进行控制 | boolean \| [editable](#editable) | false |
| ellipsis | 自动溢出省略，为对象时可设置省略行数、是否可展开、添加后缀等 | boolean \| [ellipsis](#ellipsis) | false |
| mark | 添加标记样式 | boolean | false |
| strong | 是否加粗 | boolean | false |
| italic | 是否斜体 | boolean | false |
| type | 文本类型 | `secondary` \| `success` \| `warning` \| `danger` | - |
| underline | 添加下划线样式 | boolean | false |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | EditableTextClassNamesType | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | EditableTextStylesType | - |

#### 事件 {#editable-paragraph-events}

| 事件 | 说明 | 类型 |
| --- | --- | --- |
| click | 点击时的回调 | (event: MouseEvent) =&gt; void |
| copy | 拷贝成功的回调函数 | (event: MouseEvent) =&gt; void |

## 类型 {#types}

### copyable

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| format | 剪切板数据的 MIME Type | 'text/plain' \| 'text/html' | - |
| icon | 自定义拷贝图标：\[默认图标, 拷贝后的图标] | \[VueNode, VueNode] | - |
| text | 拷贝到剪切板里的文本 | string | - |
| tooltips | 自定义提示文案，为 false 时隐藏文案 | \[VueNode, VueNode] | \[`复制`, `复制成功`] |
| tabIndex | 自定义复制按钮的 tabIndex | number | 0 |

### editable

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| autoSize | `autoSize` 属性的 textarea | boolean \| &#123; minRows: number, maxRows: number &#125; | - |
| bordered | 编辑态 textarea 是否显示边框 | boolean | false |
| editing | 控制是否是编辑中状态 | boolean | false |
| icon | 自定义编辑图标 | VueNode | &lt;EditOutlined /&gt; |
| maxLength | 编辑中文本域最大长度 | number | - |
| tooltip | 自定义提示文本，为 false 时关闭 | VueNode | `编辑` |
| text | 显式地指定编辑文案，为空时将隐式地使用 children | string | - |
| triggerType | 编辑模式触发器类型：图标、文本或者两者都设置 | Array&lt;`icon`\|`text`&gt; | \[`icon`] |
| tabIndex | 自定义编辑按钮的 tabIndex | number | 0 |

### ellipsis

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| expandable | 是否可展开 | boolean \| 'collapsible' | - |
| rows | 最多显示的行数 | number | - |
| suffix | 自定义省略内容后缀 | string | - |
| symbol | 自定义展开描述文案 | VueNode \| ((expanded: boolean) =&gt; VueNode) | `展开` `收起` |
| tooltip | 省略时，展示提示信息 | VueNode \| [TooltipProps](/components/tooltip-cn/#api) | - |
| defaultExpanded | 默认展开或收起 | boolean | - |
| expanded | 展开或收起 | boolean | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="EditableText" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
