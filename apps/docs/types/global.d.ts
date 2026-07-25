export {}

/// <reference path="../../../packages/design-web/global.d.ts" />

declare module 'vue' {
  export interface GlobalComponents {
    AScrollbar: typeof import('@antdv-next/pro')['Scrollbar']
  }
}
