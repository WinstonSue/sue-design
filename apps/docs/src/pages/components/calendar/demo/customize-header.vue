<docs lang="zh-CN">
自定义日历头部内容。
</docs>

<docs lang="en-US">
Customize Calendar header content.
</docs>

<script setup lang="ts">
import type { Dayjs } from 'dayjs'
import { theme } from '@sue/design-web-vue'
import dayjs from 'dayjs'
import dayLocaleData from 'dayjs/plugin/localeData'
import 'dayjs/locale/zh-cn'

dayjs.extend(dayLocaleData)

const { token } = theme.useToken()
function getYearOptions(value: Dayjs) {
  const year = value.year()

  const yearOptions = Array.from({ length: 20 }, (_, i) => {
    const label = year - 10 + i
    return { label, value: label }
  })
  return yearOptions
}

function getMonthOptions(value: Dayjs) {
  const monthOptions = value
    .localeData()
    .monthsShort()
    .map((label, index) => ({
      label,
      value: index,
    }))
  return monthOptions
}
</script>

<template>
  <div class="wrapStyle">
    <yc-calendar :fullscreen="false">
      <template #headerRender="{ value, type, onChange, onTypeChange }">
        <div style="padding: 8px;">
          <yc-editable-text :level="4">
            Custom header
          </yc-editable-text>
          <yc-flex gap="8">
            <yc-radio-group size="small" :value="type" @change="(e) => onTypeChange(e.target.value)">
              <yc-radio-button value="month">
                Month
              </yc-radio-button>
              <yc-radio-button value="year">
                Year
              </yc-radio-button>
            </yc-radio-group>
            <yc-select
              size="small"
              :popup-match-select-width="false"
              :value="value.year()"
              :options="getYearOptions(value)"
              @change="(newYear) => onChange(value.clone().year(newYear))"
            />
            <yc-select
              size="small"
              :popup-match-select-width="false"
              :value="value.month()"
              :options="getMonthOptions(value)"
              @change="(newMonth) => onChange(value.clone().month(newMonth))"
            />
          </yc-flex>
        </div>
      </template>
    </yc-calendar>
  </div>
</template>

<style scoped>
.wrapStyle {
  width: 300px;
  border: 1px solid v-bind('token.colorBorder');
  border-radius: 8px;
}
</style>
