export {}

/// <reference path="../../../packages/design-web-vue/global.d.ts" />

declare module 'vue' {
  export interface GlobalComponents {
    AScrollbar: typeof import('@antdv-next/pro')['Scrollbar']
  }
}
