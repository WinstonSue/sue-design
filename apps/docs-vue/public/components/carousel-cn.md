# Carousel

## 何时使用 {#when-to-use}

- 当有一组平级的内容。
- 当内容空间不足时，可以用走马灯的形式进行收纳，进行轮播展现。
- 常用于一组图片或卡片轮播。

## 代码演示 {#examples}

### 基本
最简单的用法。
```vue
<script setup lang="ts">
function onChange(currentSlide: number) {
  console.log('current slide is', currentSlide)
}
</script>

<template>
  <sue-carousel :after-change="onChange">
    <div>
      <h3 class="custom-carousel-item">
        1
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        2
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        3
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        4
      </h3>
    </div>
  </sue-carousel>
</template>
```
### 位置
位置有 4 个方向。
```vue
<script setup lang="ts">
import type { CarouselProps } from '@w-sue/design-web-vue'
import { ref } from 'vue'

type DotPlacement = CarouselProps['dotPlacement']

const dotPlacement = ref<DotPlacement>('top')
</script>

<template>
  <sue-radio-group v-model:value="dotPlacement" style="margin-bottom: 8px">
    <sue-radio-button value="top">
      Top
    </sue-radio-button>
    <sue-radio-button value="bottom">
      Bottom
    </sue-radio-button>
    <sue-radio-button value="start">
      Start
    </sue-radio-button>
    <sue-radio-button value="end">
      End
    </sue-radio-button>
  </sue-radio-group>
  <sue-carousel :dot-placement="dotPlacement">
    <div>
      <h3 class="custom-carousel-item">
        1
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        2
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        3
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        4
      </h3>
    </div>
  </sue-carousel>
</template>
```
### 自动切换
定时切换下一张。
```vue
<template>
  <sue-carousel autoplay>
    <div>
      <h3 class="custom-carousel-item">
        1
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        2
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        3
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        4
      </h3>
    </div>
  </sue-carousel>
</template>
```
### 渐显
切换效果为渐显。
```vue
<template>
  <sue-carousel effect="fade">
    <div>
      <h3 class="custom-carousel-item">
        1
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        2
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        3
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        4
      </h3>
    </div>
  </sue-carousel>
</template>
```
### 切换箭头
显示切换箭头。
```vue
<template>
  <sue-carousel arrows :infinite="false">
    <div>
      <h3 class="custom-carousel-item">
        1
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        2
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        3
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        4
      </h3>
    </div>
  </sue-carousel>
  <br>
  <sue-carousel arrows dot-placement="start" :infinite="false">
    <div>
      <h3 class="custom-carousel-item">
        1
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        2
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        3
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        4
      </h3>
    </div>
  </sue-carousel>
</template>
```
### 进度条
展示指示点的进度。
```vue
<template>
  <sue-carousel :autoplay="{ dotDuration: true }" :autoplay-speed="5000">
    <div>
      <h3 class="custom-carousel-item">
        1
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        2
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        3
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        4
      </h3>
    </div>
  </sue-carousel>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| effect | 动画效果函数 | CarouselEffect | `scrollx` | - |
| id | - | string | - | - |
| slickGoTo | - | number | - | - |
| dotPlacement | 面板指示点位置，可选 `top` `bottom` `start` `end` | DotPlacement | `bottom` | - |
| dots | 是否显示面板指示点，如果为 `object` 则可以指定 `dotsClass` | boolean \| &#123; class?: string &#125; | true | - |
| waitForAnimate | 是否等待切换动画 | boolean | false | - |
| autoplay | 是否自动切换，如果为 object 可以指定 `dotDuration` 来展示指示点进度条 | boolean \| &#123; dotDuration?: boolean &#125; | false | - |
| prevArrow | - | VueNode | - | - |
| nextArrow | - | VueNode | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| init | - | NonNullable&lt;Settings['onInit']&gt; | - |
| reInit | - | NonNullable&lt;Settings['onReInit']&gt; | - |
| edge | - | NonNullable&lt;Settings['onEdge']&gt; | - |
| swipe | - | NonNullable&lt;Settings['onSwipe']&gt; | - |
| lazyLoad | - | NonNullable&lt;Settings['onLazyLoad']&gt; | - |
| lazyLoadError | - | NonNullable&lt;Settings['onLazyLoadError']&gt; | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| prevArrow | - | () =&gt; any | - |
| nextArrow | - | () =&gt; any | - |

### 方法 {#methods}

| 方法 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| goTo | - | (slide: number, dontAnimate?: boolean) =&gt; void | - |
| next | - | () =&gt; void | - |
| prev | - | () =&gt; void | - |
| autoPlay | - | (playType?: 'update' \| 'leave' \| 'blur') =&gt; void | - |
| innerSlider | - | any | - |

## 主题变量（Design Token）

<ComponentTokenTable component="Carousel" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
