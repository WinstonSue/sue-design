# EditableText

## When To Use {#when-to-use}

- When inline text or headings need edit, copy, or ellipsis interactions.
- When paragraph content needs edit, copy, or multi-line ellipsis interactions.

## Examples {#examples}

### Basic
Display the document sample.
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
### Heading Levels
Display title in different levels.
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
### Text Styles
Provides multiple text styles.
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
### Editable
Makes EditableText editable.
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
### Copyable
Makes EditableText copyable with the click of a button.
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
### Ellipsis
Multiple line ellipsis support. You can use `tooltip` to configure ellipsis tooltip. The `expandable` property is recommended when you have lots of content.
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
### Controlled ellipsis expand/collapse
Controlled multi line text omission.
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
### Ellipsis from middle
You can ellipsis content from middle by customize `ellipsis={{ suffix: ... }}`.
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
### Suffix
Add suffix ellipsis support.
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

Common props ref: [Common props](/docs/vue/common-props)

### EditableText {#editable-text}

#### Props {#editable-text-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| code | Code style | boolean | false | - |
| copyable | Whether to be copyable, customize it via setting an object | boolean \| [copyable](#copyable) | false | - |
| delete | Deleted line style | boolean | false | - |
| disabled | Disabled content | boolean | false | - |
| editable | If editable. Can control edit state when it is an object | boolean \| [editable](#editable) | false | - |
| ellipsis | Display ellipsis when text overflows, can configure rows, expandable, suffix and callbacks by using object | boolean \| [ellipsis](#ellipsis) | false | - |
| keyboard | Keyboard style | boolean | false | - |
| level | Set heading level. When unset, renders as `span`; when set, renders as `h1` through `h6` | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | - | - |
| mark | Marked style | boolean | false | - |
| strong | Bold style | boolean | false | - |
| italic | Italic style | boolean | false | - |
| type | Content type | `secondary` \| `success` \| `warning` \| `danger` | - | - |
| underline | Underlined style | boolean | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | EditableTextClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | EditableTextStylesType | - | - |

#### Events {#editable-text-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| click | Set the handler to handle click event | (event: MouseEvent) =&gt; void | - |
| copy | Called when copied text | (event: MouseEvent) =&gt; void | - |

### EditableParagraph {#editable-paragraph}

#### Props {#editable-paragraph-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| code | Code style | boolean | false | - |
| copyable | Whether to be copyable, customize it via setting an object | boolean \| [copyable](#copyable) | false | - |
| delete | Deleted line style | boolean | false | - |
| disabled | Disabled content | boolean | false | - |
| editable | If editable. Can control edit state when it is an object | boolean \| [editable](#editable) | false | - |
| ellipsis | Display ellipsis when text overflows, can configure rows and expandable by using object | boolean \| [ellipsis](#ellipsis) | false | - |
| mark | Marked style | boolean | false | - |
| strong | Bold style | boolean | false | - |
| italic | Italic style | boolean | false | - |
| type | Content type | `secondary` \| `success` \| `warning` \| `danger` | - | - |
| underline | Underlined style | boolean | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | EditableTextClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | EditableTextStylesType | - | - |

#### Events {#editable-paragraph-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| click | Set the handler to handle click event | (event: MouseEvent) =&gt; void | - |
| copy | Called when copied text | (event: MouseEvent) =&gt; void | - |

## Types {#types}

### copyable {#copyable}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| format | The MIME type of the text | 'text/plain' \| 'text/html' | - | - |
| icon | Custom copy icon: \[copyIcon, copiedIcon] | \[VueNode, VueNode] | - | - |
| text | The text to copy | string | - | - |
| tooltips | Custom tooltip text, hide when it is false | \[VueNode, VueNode] | \[`Copy`, `Copied`] | - |
| tabIndex | Set tabIndex of the copy button | number | 0 | - |

### editable {#editable}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoSize | `autoSize` attribute of textarea | boolean \| &#123; minRows: number, maxRows: number &#125; | - | - |
| bordered | Whether the textarea in edit mode has a visible border | boolean | false | - |
| editing | Whether it is editing | boolean | false | - |
| icon | Custom editable icon | VueNode | &lt;EditOutlined /&gt; | - |
| maxLength | `maxLength` attribute of textarea | number | - | - |
| tooltip | Custom tooltip text, hide when it is false | VueNode | `Edit` | - |
| text | Edit text, specify the editing content instead of using the children implicitly | string | - | - |
| triggerType | Edit mode trigger: icon, text, or both | Array&lt;`icon`\|`text`&gt; | \[`icon`] | - |
| tabIndex | Set tabIndex of the edit button | number | 0 | - |

### ellipsis {#ellipsis}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| expandable | Whether to be expandable | boolean \| 'collapsible' | - | - |
| rows | Max rows of content | number | - | - |
| suffix | Suffix of ellipsis content | string | - | - |
| symbol | Custom description of ellipsis | VueNode \| ((expanded: boolean) =&gt; VueNode) | `Expand` `Collapse` | - |
| tooltip | Show tooltip when ellipsis | VueNode \| [TooltipProps](/components/tooltip/#api) | - | - |
| defaultExpanded | Default expand or collapse | boolean | - | - |
| expanded | Expand or collapse | boolean | - | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token {#design-token}

<ComponentTokenTable component="EditableText" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
