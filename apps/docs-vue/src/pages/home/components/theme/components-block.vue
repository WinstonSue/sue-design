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

      '.sue-card-body': {
        padding: cssVar.padding,
      },
    }),
    compactContent: css({
      width: '100%',
      minWidth: 0,

      '.sue-flex:not(.sue-flex-vertical)': {
        flexWrap: 'wrap',
      },

      '.sue-picker, .sue-select, .sue-progress, .sue-slider': {
        minWidth: 0,
      },

      '.sue-timeline': {
        minWidth: 0,
      },

      '.sue-radio-group, .sue-checkbox-group': {
        maxWidth: '100%',
      },

      '.sue-checkbox-group': {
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
  <sue-config-provider v-bind="mergedConfig">
    <sue-card :class="[containerClassName, styles.container, compact && styles.compactCard]">
      <sue-app>
        <sue-flex vertical gap="middle" :style="style" :class="[className, compact && styles.compactContent]">
          <ModalPanel title="Antdv Next" width="100%">
            {{ t('homePage.componentsBlock.text') }}
          </ModalPanel>

          <sue-alert :message="t('homePage.componentsBlock.infoText')" type="info" />

          <sue-flex gap="middle">
            <div style="flex: none;">
              <sue-space-compact>
                <sue-button>{{ t('homePage.componentsBlock.dropdown') }}</sue-button>
                <sue-dropdown :menu="{ items: dropdownItems }">
                  <sue-button>
                    <template #icon>
                      <DownOutlined />
                    </template>
                  </sue-button>
                </sue-dropdown>
              </sue-space-compact>
            </div>

            <sue-color-picker show-text default-value="#1677ff" style="flex: none;" />

            <sue-select
              style="flex: auto;"
              mode="multiple"
              max-tag-count="responsive"
              :default-value="['apple', 'banana']"
              :options="selectOptions"
            />
          </sue-flex>

          <sue-flex gap="middle">
            <sue-date-picker />

            <sue-select
              style="flex: auto;"
              mode="multiple"
              max-tag-count="responsive"
              :default-value="['apple', 'banana']"
              :options="selectOptions"
            />
          </sue-flex>

          <sue-progress style="margin: 0;" :percent="60" />

          <sue-timeline orientation="horizontal" :items="timelineItems" />

          <sue-slider :default-value="50" />

          <sue-flex gap="middle">
            <sue-button type="primary" :class="styles.flexAuto">
              {{ t('homePage.componentsBlock.primary') }}
            </sue-button>
            <sue-button type="primary" danger :class="styles.flexAuto">
              {{ t('homePage.componentsBlock.danger') }}
            </sue-button>
            <sue-button :class="styles.flexAuto">
              {{ t('homePage.componentsBlock.default') }}
            </sue-button>
            <sue-button type="dashed" :class="styles.flexAuto">
              {{ t('homePage.componentsBlock.dashed') }}
            </sue-button>
          </sue-flex>

          <sue-flex gap="middle">
            <sue-switch :default-value="true" style="width: 48px;">
              <template #checkedChildren>
                <CheckOutlined />
              </template>
              <template #unCheckedChildren>
                <CloseOutlined />
              </template>
            </sue-switch>
            <sue-checkbox-group
              :options="checkboxOptions"
              :default-value="[t('homePage.componentsBlock.apple')]"
            />
            <sue-radio-group
              :default-value="t('homePage.componentsBlock.apple')"
              :options="radioOptions"
            />
          </sue-flex>

          <sue-flex gap="middle" align="center">
            <sue-radio-group default-value="a">
              <sue-radio-button value="a">
                A
              </sue-radio-button>
              <sue-radio-button value="b">
                B
              </sue-radio-button>
              <sue-radio-button value="c">
                C
              </sue-radio-button>
            </sue-radio-group>
            <sue-segmented :default-value="t('homePage.componentsBlock.segmentedDaily')" :options="segmentedOptions" />
          </sue-flex>
        </sue-flex>
      </sue-app>
    </sue-card>
  </sue-config-provider>
</template>
