<script setup lang="ts">
import type { ConfigProviderProps } from '@sue/design-web-vue'
import type { CSSProperties } from 'vue'
import {
  CheckOutlined,
  CloseOutlined,
  DownOutlined,
} from '@sue/design-web-vue'
import { Modal } from '@sue/design-web-vue'
import { createStyles } from 'antdv-style'
import { computed } from 'vue'
import { useLocale } from '@/composables/use-locale'

interface ComponentsBlockProps {
  config?: ConfigProviderProps
  style?: CSSProperties
  className?: string
  containerClassName?: string
  inherit?: boolean
  compact?: boolean
}

const props = withDefaults(defineProps<ComponentsBlockProps>(), {
  inherit: false,
})

const ModalPanel = (Modal as any)._InternalPanelDoNotUseOrYouWillBeFired

const useStyle = createStyles(({ css, cssVar }) => {
  return {
    container: css({
      backgroundColor: `color-mix(in srgb, ${cssVar.colorBgContainer} 70%, transparent)`,
      backdropFilter: 'blur(12px)',
    }),
    flexAuto: css({
      flex: 'auto',
    }),
    compactCard: css({
      width: '100%',
      overflow: 'hidden',

      '.yc-card-body': {
        padding: cssVar.padding,
      },
    }),
    compactContent: css({
      width: '100%',
      minWidth: 0,

      '.yc-flex:not(.yc-flex-vertical)': {
        flexWrap: 'wrap',
      },

      '.yc-picker, .yc-select, .yc-progress, .yc-slider': {
        minWidth: 0,
      },

      '.yc-timeline': {
        minWidth: 0,
      },

      '.yc-radio-group, .yc-checkbox-group': {
        maxWidth: '100%',
      },

      '.yc-checkbox-group': {
        display: 'flex',
        flexWrap: 'wrap',
        gap: cssVar.marginXS,
      },
    }),
  }
})

const { styles } = useStyle()
const { t } = useLocale()

const mergedConfig = computed<ConfigProviderProps>(() => {
  const { theme, ...restConfig } = props.config || {}
  return {
    ...restConfig,
    theme: {
      ...theme,
      inherit: props.inherit,
    },
  }
})

const dropdownItems = computed(() =>
  Array.from({ length: 5 }).map((_, index) => ({
    key: `opt${index}`,
    label: `${t('homePage.componentsBlock.option')} ${index}`,
  })),
)

const selectOptions = computed(() => [
  { value: 'apple', label: t('homePage.componentsBlock.apple') },
  { value: 'banana', label: t('homePage.componentsBlock.banana') },
  { value: 'orange', label: t('homePage.componentsBlock.orange') },
  { value: 'watermelon', label: t('homePage.componentsBlock.watermelon') },
])

const timelineItems = computed(() => [
  { content: t('homePage.componentsBlock.finished'), color: 'green' },
  { content: t('homePage.componentsBlock.inProgress'), loading: true },
  { content: t('homePage.componentsBlock.waiting'), color: 'gray' },
])

const checkboxOptions = computed(() => [
  t('homePage.componentsBlock.apple'),
  t('homePage.componentsBlock.banana'),
  t('homePage.componentsBlock.orange'),
])

const radioOptions = computed(() => [
  t('homePage.componentsBlock.apple'),
  t('homePage.componentsBlock.banana'),
])

const segmentedOptions = computed(() => [
  t('homePage.componentsBlock.segmentedDaily'),
  t('homePage.componentsBlock.segmentedWeekly'),
  t('homePage.componentsBlock.segmentedMonthly'),
])
</script>

<template>
  <yc-config-provider v-bind="mergedConfig">
    <yc-card :class="[containerClassName, styles.container, compact && styles.compactCard]">
      <yc-app>
        <yc-flex vertical gap="middle" :style="style" :class="[className, compact && styles.compactContent]">
          <ModalPanel title="Antdv Next" width="100%">
            {{ t('homePage.componentsBlock.text') }}
          </ModalPanel>

          <yc-alert :message="t('homePage.componentsBlock.infoText')" type="info" />

          <yc-flex gap="middle">
            <div style="flex: none;">
              <yc-space-compact>
                <yc-button>{{ t('homePage.componentsBlock.dropdown') }}</yc-button>
                <yc-dropdown :menu="{ items: dropdownItems }">
                  <yc-button>
                    <template #icon>
                      <DownOutlined />
                    </template>
                  </yc-button>
                </yc-dropdown>
              </yc-space-compact>
            </div>

            <yc-color-picker show-text default-value="#1677ff" style="flex: none;" />

            <yc-select
              style="flex: auto;"
              mode="multiple"
              max-tag-count="responsive"
              :default-value="['apple', 'banana']"
              :options="selectOptions"
            />
          </yc-flex>

          <yc-flex gap="middle">
            <yc-date-picker />

            <yc-select
              style="flex: auto;"
              mode="multiple"
              max-tag-count="responsive"
              :default-value="['apple', 'banana']"
              :options="selectOptions"
            />
          </yc-flex>

          <yc-progress style="margin: 0;" :percent="60" />

          <yc-timeline orientation="horizontal" :items="timelineItems" />

          <yc-slider :default-value="50" />

          <yc-flex gap="middle">
            <yc-button type="primary" :class="styles.flexAuto">
              {{ t('homePage.componentsBlock.primary') }}
            </yc-button>
            <yc-button type="primary" danger :class="styles.flexAuto">
              {{ t('homePage.componentsBlock.danger') }}
            </yc-button>
            <yc-button :class="styles.flexAuto">
              {{ t('homePage.componentsBlock.default') }}
            </yc-button>
            <yc-button type="dashed" :class="styles.flexAuto">
              {{ t('homePage.componentsBlock.dashed') }}
            </yc-button>
          </yc-flex>

          <yc-flex gap="middle">
            <yc-switch :default-value="true" style="width: 48px;">
              <template #checkedChildren>
                <CheckOutlined />
              </template>
              <template #unCheckedChildren>
                <CloseOutlined />
              </template>
            </yc-switch>
            <yc-checkbox-group
              :options="checkboxOptions"
              :default-value="[t('homePage.componentsBlock.apple')]"
            />
            <yc-radio-group
              :default-value="t('homePage.componentsBlock.apple')"
              :options="radioOptions"
            />
          </yc-flex>

          <yc-flex gap="middle" align="center">
            <yc-radio-group default-value="a">
              <yc-radio-button value="a">
                A
              </yc-radio-button>
              <yc-radio-button value="b">
                B
              </yc-radio-button>
              <yc-radio-button value="c">
                C
              </yc-radio-button>
            </yc-radio-group>
            <yc-segmented :default-value="t('homePage.componentsBlock.segmentedDaily')" :options="segmentedOptions" />
          </yc-flex>
        </yc-flex>
      </yc-app>
    </yc-card>
  </yc-config-provider>
</template>
