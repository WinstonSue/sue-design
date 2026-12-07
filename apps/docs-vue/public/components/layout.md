# Layout

## When To Use

- Use `Layout` to compose the page shell with `Header`, `Sider`, `Content`, and `Footer`. See Basic Structure.
- For common application shells, see Header-Content-Footer, Sider, Header-Sider, and Header Sider 2.
- For navigation behavior, see Responsive, Fixed Header, Fixed Sider, and Custom trigger.
- Use Grid or Flex to arrange page content inside the Layout shell.

## Specification

### Size

The first level navigation is left aligned near a logo, and the secondary menu is right aligned.

- Top Navigation: the height of the first level navigation is `64px`, and the second level navigation is `48px`.
- Top Navigation (for landing pages): the height of the first level navigation is `80px`, and the second level navigation is `56px`.
- Calculation formula of a top navigation: `48+8n`.
- Calculation formula of an aside navigation: `200+8n`.

### Interaction rules

- The first level navigation and the last level navigation should be distinguishable by visualization;
- The current item should have the highest priority of visualization;
- When the current navigation item is collapsed, the style of the current navigation item is applied to its parent level;
- The left side navigation bar has support for both the accordion and expanding styles; you can choose the one that fits your case the best.

## Visualization rules

Style of a navigation should conform to its level.

- **Emphasis by colorblock**

  When the background color is a deep color, you can use this pattern for the parent level navigation item of the current page.

- **The highlight match stick**

  When the background color is a light color, you can use this pattern for the current page navigation item; we recommend using it for the last item of the navigation path.

- **Highlighted font**

  From the visualization aspect, a highlighted font is stronger than colorblock; this pattern is often used for the parent level of the current item.

- **Enlarge the size of the font**

  `12px`, `14px` is a standard font size of navigation's, `14px` is used for the first and the second level of the navigation. You can choose an appropriate font size regarding the level of your navigation.

## Component Overview

- `Layout`: The layout wrapper, in which `Header` `Sider` `Content` `Footer` or `Layout` itself can be nested, and can be placed in any parent container.
- `Header`: The top layout with the default style, in which any element can be nested, and must be placed in `Layout`.
- `Sider`: The sidebar with default style and basic functions, in which any element can be nested, and must be placed in `Layout`.
- `Content`: The content layout with the default style, in which any element can be nested, and must be placed in `Layout`.
- `Footer`: The bottom layout with the default style, in which any element can be nested, and must be placed in `Layout`.

> Based on `flex layout`, please pay attention to the [compatibility](http://caniuse.com/#search=flex).

## Examples {#examples}

### Basic Structure
Classic page layouts.
```vue
<template>
  <sue-flex gap="middle" wrap>
    <sue-layout class="demo-layout">
      <sue-layout-header class="demo-header">
        Header
      </sue-layout-header>
      <sue-layout-content class="demo-content">
        Content
      </sue-layout-content>
      <sue-layout-footer class="demo-footer">
        Footer
      </sue-layout-footer>
    </sue-layout>

    <sue-layout class="demo-layout">
      <sue-layout-header class="demo-header">
        Header
      </sue-layout-header>
      <sue-layout>
        <sue-layout-sider width="25%" class="demo-sider">
          Sider
        </sue-layout-sider>
        <sue-layout-content class="demo-content">
          Content
        </sue-layout-content>
      </sue-layout>
      <sue-layout-footer class="demo-footer">
        Footer
      </sue-layout-footer>
    </sue-layout>

    <sue-layout class="demo-layout">
      <sue-layout-header class="demo-header">
        Header
      </sue-layout-header>
      <sue-layout>
        <sue-layout-content class="demo-content">
          Content
        </sue-layout-content>
        <sue-layout-sider width="25%" class="demo-sider">
          Sider
        </sue-layout-sider>
      </sue-layout>
      <sue-layout-footer class="demo-footer">
        Footer
      </sue-layout-footer>
    </sue-layout>

    <sue-layout class="demo-layout">
      <sue-layout-sider width="25%" class="demo-sider">
        Sider
      </sue-layout-sider>
      <sue-layout>
        <sue-layout-header class="demo-header">
          Header
        </sue-layout-header>
        <sue-layout-content class="demo-content">
          Content
        </sue-layout-content>
        <sue-layout-footer class="demo-footer">
          Footer
        </sue-layout-footer>
      </sue-layout>
    </sue-layout>
  </sue-flex>
</template>

<style scoped>
.demo-layout {
  border-radius: 8px;
  overflow: hidden;
  width: calc(50% - 8px);
  max-width: calc(50% - 8px);
}

.demo-header {
  text-align: center;
  color: #fff;
  height: 64px;
  padding-inline: 48px;
  line-height: 64px;
  background-color: #4096ff;
}

.demo-content {
  text-align: center;
  min-height: 120px;
  line-height: 120px;
  color: #fff;
  background-color: #0958d9;
}

.demo-sider {
  text-align: center;
  line-height: 120px;
  color: #fff;
  background-color: #1677ff;
}

.demo-footer {
  text-align: center;
  color: #fff;
  background-color: #4096ff;
}
</style>
```
### Header-Content-Footer
The most basic \"header-content-footer\" layout.

Generally, the mainnav is placed at the top of the page, and includes the logo, the first level navigation, and the secondary menu (users, settings, notifications) from left to right in it. We always put contents in a fixed size navigation (eg: `1200px`), the layout of the whole page is stable, it's not affected by the viewing area.

Top-bottom structure is conformed with the top-bottom viewing habit, it's a classical navigation pattern of websites. This pattern demonstrates efficiency in the main workarea, while using some vertical space. And because the horizontal space of the navigation is limited, this pattern is not suitable for cases when the first level navigation contains many elements or links.
```vue
<script setup lang="ts">
import type { BreadcrumbItemType, MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()
const year = new Date().getFullYear()

const items: MenuItemType[] = Array.from({ length: 15 }).map((_, index) => ({
  key: String(index + 1),
  label: `nav ${index + 1}`,
}))

const breadcrumbItems: BreadcrumbItemType[] = [
  { title: 'Home' },
  { title: 'List' },
  { title: 'App' },
]
</script>

<template>
  <sue-layout>
    <sue-layout-header class="demo-header">
      <div class="demo-logo" />
      <sue-menu
        theme="dark"
        mode="horizontal"
        :default-selected-keys="['2']"
        :items="items"
        class="demo-menu"
      />
    </sue-layout-header>
    <sue-layout-content class="demo-content">
      <sue-breadcrumb class="demo-breadcrumb" :items="breadcrumbItems" />
      <div
        class="demo-content-box"
        :style="{
          background: token.colorBgContainer,
          borderRadius: `${token.borderRadiusLG}px`,
        }"
      >
        Content
      </div>
    </sue-layout-content>
    <sue-layout-footer class="demo-footer">
      Sue Design ©{{ year }} Created by Sue Design
    </sue-layout-footer>
  </sue-layout>
</template>

<style scoped>
.demo-header {
  display: flex;
  align-items: center;
}

.demo-menu {
  flex: 1;
  min-width: 0;
}

.demo-content {
  padding: 0 48px;
}

.demo-breadcrumb {
  margin: 16px 0;
}

.demo-content-box {
  min-height: 280px;
  padding: 24px;
}

.demo-footer {
  text-align: center;
}

.demo-logo {
  width: 120px;
  height: 32px;
  margin: 16px 24px 16px 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
</style>
```
### Header-Sider
Both the top navigation and the sidebar, commonly used in documentation site.
```vue
<script setup lang="ts">
import { Bell, Laptop, User } from '@lucide/vue'
import type { BreadcrumbItemType, MenuItemType } from '@w-sue/design-web-vue'

import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()
const year = new Date().getFullYear()

const items1: MenuItemType[] = ['1', '2', '3'].map(key => ({
  key,
  label: `nav ${key}`,
}))

const items2: MenuItemType[] = [User, Laptop, Bell].map((icon, index) => {
  const key = String(index + 1)
  return {
    key: `sub${key}`,
    icon,
    label: `subnav ${key}`,
    children: Array.from({ length: 4 }).map((_, childIndex) => {
      const childKey = index * 4 + childIndex + 1
      return {
        key: String(childKey),
        label: `option${childKey}`,
      }
    }),
  }
})

const breadcrumbItems: BreadcrumbItemType[] = [
  { title: 'Home' },
  { title: 'List' },
  { title: 'App' },
]
</script>

<template>
  <sue-layout>
    <sue-layout-header class="demo-header">
      <div class="demo-logo" />
      <sue-menu
        theme="dark"
        mode="horizontal"
        :default-selected-keys="['2']"
        :items="items1"
        class="demo-menu"
      />
    </sue-layout-header>
    <div class="demo-body">
      <sue-breadcrumb class="demo-breadcrumb" :items="breadcrumbItems" />
      <sue-layout
        class="demo-inner"
        :style="{
          background: token.colorBgContainer,
          borderRadius: `${token.borderRadiusLG}px`,
        }"
      >
        <sue-layout-sider :style="{ background: token.colorBgContainer }" :width="200">
          <sue-menu
            mode="inline"
            :default-selected-keys="['1']"
            :default-open-keys="['sub1']"
            :items="items2"
            class="demo-sider-menu"
          />
        </sue-layout-sider>
        <sue-layout-content class="demo-content">
          Content
        </sue-layout-content>
      </sue-layout>
    </div>
    <sue-layout-footer class="demo-footer">
      Sue Design ©{{ year }} Created by Sue Design
    </sue-layout-footer>
  </sue-layout>
</template>

<style scoped>
.demo-header {
  display: flex;
  align-items: center;
}

.demo-menu {
  flex: 1;
  min-width: 0;
}

.demo-body {
  padding: 0 48px;
}

.demo-breadcrumb {
  margin: 16px 0;
}

.demo-inner {
  padding: 24px 0;
}

.demo-sider-menu {
  height: 100%;
}

.demo-content {
  padding: 0 24px;
  min-height: 280px;
}

.demo-footer {
  text-align: center;
}

.demo-logo {
  width: 120px;
  height: 32px;
  margin: 16px 24px 16px 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
</style>
```
### Header Sider 2
Both the top navigation and the sidebar, commonly used in application site.
```vue
<script setup lang="ts">
import { Bell, Laptop, User } from '@lucide/vue'
import type { BreadcrumbItemType, MenuItemType } from '@w-sue/design-web-vue'

import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

const items1: MenuItemType[] = ['1', '2', '3'].map(key => ({
  key,
  label: `nav ${key}`,
}))

const items2: MenuItemType[] = [User, Laptop, Bell].map((icon, index) => {
  const key = String(index + 1)
  return {
    key: `sub${key}`,
    icon,
    label: `subnav ${key}`,
    children: Array.from({ length: 4 }).map((_, childIndex) => {
      const childKey = index * 4 + childIndex + 1
      return {
        key: String(childKey),
        label: `option${childKey}`,
      }
    }),
  }
})

const breadcrumbItems: BreadcrumbItemType[] = [
  { title: 'Home' },
  { title: 'List' },
  { title: 'App' },
]
</script>

<template>
  <sue-layout>
    <sue-layout-header class="demo-header">
      <div class="demo-logo" />
      <sue-menu
        theme="dark"
        mode="horizontal"
        :default-selected-keys="['2']"
        :items="items1"
        class="demo-menu"
      />
    </sue-layout-header>
    <sue-layout>
      <sue-layout-sider :width="200" :style="{ background: token.colorBgContainer }">
        <sue-menu
          mode="inline"
          :default-selected-keys="['1']"
          :default-open-keys="['sub1']"
          :items="items2"
          class="demo-sider-menu"
        />
      </sue-layout-sider>
      <sue-layout class="demo-main">
        <sue-breadcrumb class="demo-breadcrumb" :items="breadcrumbItems" />
        <sue-layout-content
          class="demo-content"
          :style="{
            background: token.colorBgContainer,
            borderRadius: `${token.borderRadiusLG}px`,
          }"
        >
          Content
        </sue-layout-content>
      </sue-layout>
    </sue-layout>
  </sue-layout>
</template>

<style scoped>
.demo-header {
  display: flex;
  align-items: center;
}

.demo-menu {
  flex: 1;
  min-width: 0;
}

.demo-sider-menu {
  height: 100%;
  border-inline-end: 0;
}

.demo-main {
  padding: 0 24px 24px;
}

.demo-breadcrumb {
  margin: 16px 0;
}

.demo-content {
  padding: 24px;
  margin: 0;
  min-height: 280px;
}

.demo-logo {
  width: 120px;
  height: 32px;
  margin: 16px 24px 16px 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
</style>
```
### Sider
Two-columns layout. The sider menu can be collapsed when horizontal space is limited.

Generally, the mainnav is placed on the left side of the page, and the secondary menu is placed on the top of the working area. Contents will adapt the layout to the viewing area to improve the horizontal space usage, while the layout of the whole page is not stable.

The level of the aside navigation is scalable. The first, second, and third level navigations could be present more fluently and relevantly, and aside navigation can be fixed, allowing the user to quickly switch and spot the current position, improving the user experience. However, this navigation occupies some horizontal space of the contents.
```vue
<script setup lang="ts">
import { ChartPie, ChevronLeft, ChevronRight, File, Monitor, User, Users } from '@lucide/vue'
import type { BreadcrumbItemType, MenuItemType } from '@w-sue/design-web-vue'

import { theme } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const { token } = theme.useToken()
const year = new Date().getFullYear()

const collapsed = ref(false)

const items: MenuItemType[] = [
  { key: '1', icon: ChartPie, label: 'Option 1' },
  { key: '2', icon: Monitor, label: 'Option 2' },
  {
    key: 'sub1',
    icon: User,
    label: 'User',
    children: [
      { key: '3', label: 'Tom' },
      { key: '4', label: 'Bill' },
      { key: '5', label: 'Alex' },
    ],
  },
  {
    key: 'sub2',
    icon: Users,
    label: 'Team',
    children: [
      { key: '6', label: 'Team 1' },
      { key: '8', label: 'Team 2' },
    ],
  },
  { key: '9', icon: File, label: 'Files' },
]

const breadcrumbItems: BreadcrumbItemType[] = [
  { title: 'User' },
  { title: 'Bill' },
]
</script>

<template>
  <sue-layout class="side-layout">
    <sue-layout-sider v-model:collapsed="collapsed" collapsible>
      <template #trigger>
        <ChevronRight v-if="collapsed" />
        <ChevronLeft v-else />
      </template>
      <div class="demo-logo-vertical" />
      <sue-menu
        theme="dark"
        mode="inline"
        :default-selected-keys="['1']"
        :items="items"
      />
    </sue-layout-sider>
    <sue-layout>
      <sue-layout-header class="side-header" :style="{ background: token.colorBgContainer }" />
      <sue-layout-content class="side-content">
        <sue-breadcrumb class="side-breadcrumb" :items="breadcrumbItems" />
        <div
          class="side-content-box"
          :style="{
            background: token.colorBgContainer,
            borderRadius: `${token.borderRadiusLG}px`,
          }"
        >
          Bill is a cat.
        </div>
      </sue-layout-content>
      <sue-layout-footer class="side-footer">
        Sue Design ©{{ year }} Created by Sue Design
      </sue-layout-footer>
    </sue-layout>
  </sue-layout>
</template>

<style scoped>
.side-layout {
  min-height: 100vh;
}

.side-header {
  padding: 0;
}

.side-content {
  margin: 0 16px;
}

.side-breadcrumb {
  margin: 16px 0;
}

.side-content-box {
  padding: 24px;
  min-height: 360px;
}

.side-footer {
  text-align: center;
}

.demo-logo-vertical {
  height: 32px;
  margin: 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
</style>
```
### Custom trigger
If you want to use a customized trigger, you can hide the default one.
```vue
<script setup lang="ts">
import { PanelLeftClose, PanelLeftOpen, Upload as UploadIcon, User, Video } from '@lucide/vue'
import type { MenuItemType } from '@w-sue/design-web-vue'

import { theme } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const { token } = theme.useToken()

const collapsed = ref(false)

const items: MenuItemType[] = [
  { key: '1', icon: User, label: 'nav 1' },
  { key: '2', icon: Video, label: 'nav 2' },
  { key: '3', icon: Upload, label: 'nav 3' },
]

function toggleCollapsed() {
  collapsed.value = !collapsed.value
}
</script>

<template>
  <sue-layout>
    <sue-layout-sider v-model:collapsed="collapsed" collapsible>
      <div class="demo-logo-vertical" />
      <sue-menu
        theme="dark"
        mode="inline"
        :default-selected-keys="['1']"
        :items="items"
      />
    </sue-layout-sider>
    <sue-layout>
      <sue-layout-header class="custom-header" :style="{ background: token.colorBgContainer }">
        <sue-button type="text" class="trigger-button" @click="toggleCollapsed">
          <template #icon>
            <PanelLeftOpen v-if="collapsed" />
            <PanelLeftClose v-else />
          </template>
        </sue-button>
      </sue-layout-header>
      <sue-layout-content
        class="custom-content"
        :style="{
          background: token.colorBgContainer,
          borderRadius: `${token.borderRadiusLG}px`,
        }"
      >
        Content
      </sue-layout-content>
    </sue-layout>
  </sue-layout>
</template>

<style scoped>
.custom-header {
  padding: 0;
}

.custom-content {
  margin: 24px 16px;
  padding: 24px;
  min-height: 280px;
}

.trigger-button {
  width: 64px;
  height: 64px;
  font-size: 16px;
}

.demo-logo-vertical {
  height: 32px;
  margin: 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
</style>
```
### Responsive
a-layout-sider supports responsive layout.

> Note: You can get a responsive layout by setting `breakpoint`. The Sider will collapse to the width of `collapsedWidth` when window width is below the `breakpoint`. A special trigger will appear if `collapsedWidth` is set to 0.
```vue
<script setup lang="ts">
import { Menu as MenuIcon, Upload as UploadIcon, User, Video } from '@lucide/vue'
import type { MenuItemType } from '@w-sue/design-web-vue'

import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()
const year = new Date().getFullYear()

const items: MenuItemType[] = [User, Video, Upload, User].map(
  (icon, index) => ({
    key: String(index + 1),
    icon,
    label: `nav ${index + 1}`,
  }),
)

function handleBreakpoint(broken: boolean) {
  console.log(broken)
}

function handleCollapse(collapsed: boolean, type: string) {
  console.log(collapsed, type)
}
</script>

<template>
  <sue-layout>
    <sue-layout-sider
      breakpoint="lg"
      :collapsed-width="0"
      @breakpoint="handleBreakpoint"
      @collapse="handleCollapse"
    >
      <template #trigger>
        <MenuIcon  />
      </template>
      <div class="demo-logo-vertical" />
      <sue-menu
        theme="dark"
        mode="inline"
        :default-selected-keys="['4']"
        :items="items"
      />
    </sue-layout-sider>
    <sue-layout>
      <sue-layout-header class="responsive-header" :style="{ background: token.colorBgContainer }" />
      <sue-layout-content class="responsive-content">
        <div
          class="responsive-content-box"
          :style="{
            background: token.colorBgContainer,
            borderRadius: `${token.borderRadiusLG}px`,
          }"
        >
          content
        </div>
      </sue-layout-content>
      <sue-layout-footer class="responsive-footer">
        Sue Design ©{{ year }} Created by Sue Design
      </sue-layout-footer>
    </sue-layout>
  </sue-layout>
</template>

<style scoped>
.responsive-header {
  padding: 0;
}

.responsive-content {
  margin: 24px 16px 0;
}

.responsive-content-box {
  padding: 24px;
  min-height: 360px;
}

.responsive-footer {
  text-align: center;
}

.demo-logo-vertical {
  height: 32px;
  margin: 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
</style>
```
### Fixed Header
Sticky Header is generally used to fix the top navigation to facilitate page switching.
```vue
<script setup lang="ts">
import type { BreadcrumbItemType, MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()
const year = new Date().getFullYear()

const items: MenuItemType[] = Array.from({ length: 3 }).map((_, index) => ({
  key: String(index + 1),
  label: `nav ${index + 1}`,
}))

const breadcrumbItems: BreadcrumbItemType[] = [
  { title: 'Home' },
  { title: 'List' },
  { title: 'App' },
]
</script>

<template>
  <sue-layout>
    <sue-layout-header class="demo-header">
      <div class="demo-logo" />
      <sue-menu
        theme="dark"
        mode="horizontal"
        :default-selected-keys="['2']"
        :items="items"
        class="demo-menu"
      />
    </sue-layout-header>
    <sue-layout-content class="demo-content">
      <sue-breadcrumb class="demo-breadcrumb" :items="breadcrumbItems" />
      <div
        class="demo-content-box"
        :style="{
          background: token.colorBgContainer,
          borderRadius: `${token.borderRadiusLG}px`,
        }"
      >
        Content
      </div>
    </sue-layout-content>
    <sue-layout-footer class="demo-footer">
      Sue Design ©{{ year }} Created by Sue Design
    </sue-layout-footer>
  </sue-layout>
</template>

<style scoped>
.demo-header {
  position: sticky;
  top: 0;
  z-index: 1;
  width: 100%;
  display: flex;
  align-items: center;
}

.demo-menu {
  flex: 1;
  min-width: 0;
}

.demo-content {
  padding: 0 48px;
}

.demo-breadcrumb {
  margin: 16px 0;
}

.demo-content-box {
  padding: 24px;
  min-height: 380px;
}

.demo-footer {
  text-align: center;
}

.demo-logo {
  width: 120px;
  height: 32px;
  margin: 16px 24px 16px 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
</style>
```
### Fixed Sider
When dealing with long content, a sticky sider can provide a better user experience.
```vue
<script setup lang="ts">
import { ChartColumn, Cloud, LayoutGrid, Store, Upload as UploadIcon, User, Users, Video } from '@lucide/vue'
import type { MenuItemType } from '@w-sue/design-web-vue'

import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()
const year = new Date().getFullYear()

const siderStyle: CSSProperties = {
  overflow: 'auto',
  height: '100vh',
  position: 'sticky',
  insetInlineStart: 0,
  top: 0,
  scrollbarWidth: 'thin',
  scrollbarGutter: 'stable',
}

const items: MenuItemType[] = [
  User,
  Video,
  Upload,
  ChartColumn,
  Cloud,
  LayoutGrid,
  Users,
  Store,
].map((icon, index) => ({
  key: String(index + 1),
  icon,
  label: `nav ${index + 1}`,
}))
</script>

<template>
  <sue-layout :has-sider="true">
    <sue-layout-sider :style="siderStyle">
      <div class="demo-logo-vertical" />
      <sue-menu
        theme="dark"
        mode="inline"
        :default-selected-keys="['4']"
        :items="items"
      />
    </sue-layout-sider>
    <sue-layout>
      <sue-layout-header class="fixed-header" :style="{ background: token.colorBgContainer }" />
      <sue-layout-content class="fixed-content">
        <div
          class="fixed-content-box"
          :style="{
            background: token.colorBgContainer,
            borderRadius: `${token.borderRadiusLG}px`,
          }"
        >
          <p>long content</p>
          <template v-for="index in 100" :key="index">
            {{ index % 20 === 0 && index !== 0 ? 'more' : '...' }}
            <br>
          </template>
        </div>
      </sue-layout-content>
      <sue-layout-footer class="fixed-footer">
        Sue Design ©{{ year }} Created by Sue Design
      </sue-layout-footer>
    </sue-layout>
  </sue-layout>
</template>

<style scoped>
.fixed-header {
  padding: 0;
}

.fixed-content {
  margin: 24px 16px 0;
  overflow: initial;
}

.fixed-content-box {
  padding: 24px;
  text-align: center;
}

.fixed-footer {
  text-align: center;
}

.demo-logo-vertical {
  height: 32px;
  margin: 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
}
</style>
```

## API

```html
<sue-layout>
  <sue-layout-header>header</sue-layout-header>
  <sue-layout>
    <sue-layout-sider>left sidebar</sue-layout-sider>
    <sue-layout-content>main content</sue-layout-content>
    <sue-layout-sider>right sidebar</sue-layout-sider>
  </sue-layout>
  <sue-layout-footer>footer</sue-layout-footer>
</sue-layout>
```

### Layout

Common props ref：[Common props](/docs/vue/common-props)

The wrapper.

#### Props {#layout-props}

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| hasSider | Whether contain Sider in children, don't have to assign it normally. Useful in ssr avoid style flickering | boolean | - |

### LayoutSider

#### Props {#layoutsider-props}

The sidebar.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| breakpoint | [Breakpoints](/components/grid/#col) of the responsive layout | `xs` \| `sm` \| `md` \| `lg` \| `xl` \| `xxl` \| `xxxl` | - | xxxl: 1.0.3 |
| collapsed | To set the current status | boolean | - |  |
| collapsedWidth | Width of the collapsed sidebar, by setting to 0 a special trigger will appear | number | 80 |  |
| collapsible | Whether can be collapsed | boolean | false |  |
| reverseArrow | Reverse direction of arrow, for a sider that expands from the right | boolean | false |  |
| theme | Color theme of the sidebar | `light` \| `dark` | `dark` |  |
| trigger | Specify the customized trigger, set to null to hide the trigger | ReactNode | - |  |
| width | Width of the sidebar | number \| string | 200 |  |
| zeroWidthTriggerStyle | To customize the styles of the special trigger that appears when `collapsedWidth` is 0 | object | - |  |

#### Events {#layoutsider-events}

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| breakpoint | The callback function, executed when [breakpoints](/components/grid/#api) changed | (broken: boolean) => void | - |
| collapse | The callback function, executed by clicking the trigger or activating the responsive layout | (collapsed: boolean, type: string) => void | - |

## Types

### Breakpoint width

```ts
const breakpointWidth = {
  xs: '480px',
  sm: '576px',
  md: '768px',
  lg: '992px',
  xl: '1200px',
  xxl: '1600px',
  xxxl: '1920px',
}
```

## Design Token

<ComponentTokenTable component="Layout" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
