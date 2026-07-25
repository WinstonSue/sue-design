<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useLocale } from '@/composables/use-locale'
import BannerRecommends from '../banner-recommends/index.vue'
import GroupMaskLayer from './group-mask-layer.vue'
import LuminousBg from './luminous-bg.vue'

const { t } = useLocale()
const router = useRouter()
</script>

<template>
  <GroupMaskLayer>
    <div class="antdv-home-preview-banner-holder">
      <LuminousBg />

      <article class="antdv-home-preview-banner-typography">
        <h1 class="antdv-home-preview-banner-title">
          Antdv Next
        </h1>
        <p class="antdv-home-preview-banner-slogan">
          {{ t('home.slogan') }}
        </p>
      </article>

      <yc-flex gap="middle" class="antdv-home-preview-banner-buttons">
        <yc-button type="primary" size="large" @click="router.push('/components/overview')">
          {{ t('home.start') }}
        </yc-button>
        <yc-button size="large" @click="router.push('/docs/vue/introduce')">
          {{ t('home.designLanguage') }}
        </yc-button>
      </yc-flex>

      <div class="antdv-home-preview-banner-child">
        <BannerRecommends />
      </div>

    </div>
  </GroupMaskLayer>
</template>

<style scoped>
.antdv-home-preview-banner-holder {
  height: 640px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  perspective: 800px;
  transform: translateZ(1000px);
  row-gap: var(--yc-margin-xl);
}

.antdv-home-preview-banner-typography {
  text-align: center;
  position: relative;
  z-index: 1;
  padding-inline: var(--yc-padding-xl);
  text-shadow:
    0 0 4px var(--yc-color-bg-container),
    0 0 4px var(--yc-color-bg-container),
    0 0 4px var(--yc-color-bg-container),
    0 0 4px var(--yc-color-bg-container),
    0 0 4px var(--yc-color-bg-container);
}

.antdv-home-preview-banner-title {
  font-weight: 900 !important;
  font-size: calc(var(--yc-font-size-heading-1) * 2) !important;
  line-height: var(--yc-line-height-heading-1) !important;
}

.antdv-home-preview-banner-slogan {
  font-size: calc(var(--yc-font-size-lg) * 1.5) !important;
  font-weight: 400 !important;
  margin-bottom: 0 !important;
  color: var(--yc-color-text-tertiary) !important;
}

.antdv-home-preview-banner-buttons {
  position: relative;
  z-index: 1;
  margin-bottom: var(--yc-margin-xl);
}

.antdv-home-preview-banner-child {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  z-index: 1;
}

@media (max-width: 767px) {
  .antdv-home-preview-banner-holder {
    height: auto;
    min-height: 640px;
    padding: 96px 16px 48px;
    row-gap: var(--yc-margin-lg);
  }

  .antdv-home-preview-banner-typography {
    padding-inline: 0;
  }

  .antdv-home-preview-banner-title {
    font-size: 44px !important;
  }

  .antdv-home-preview-banner-slogan {
    font-size: var(--yc-font-size-lg) !important;
    line-height: 1.6 !important;
  }

  .antdv-home-preview-banner-buttons {
    margin-bottom: var(--yc-margin-lg);
  }
}
</style>
