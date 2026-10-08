<script setup lang="ts">
import type { HomeRecommendLocale } from '@/config/home-recommends'
import { computed } from 'vue'
import { localeStore } from '@/composables/local-store'
import { useMobile } from '@/composables/mobile'
import {
  getHomeRecommendIcons,
  getHomeRecommends,
} from '@/config/home-recommends'
import RecommendCard from './recommend-card.vue'

const { isMobile } = useMobile()

const locale = computed<HomeRecommendLocale>(() => localeStore.value.startsWith('zh') ? 'cn' : 'en')
const recommends = computed(() => getHomeRecommends(locale.value).slice(0, 3))
const icons = computed(() => getHomeRecommendIcons())

function getIcon(source: string) {
  return icons.value.find(icon => icon.name === source)
}
</script>

<template>
  <sue-carousel v-if="isMobile" class="sue-home-recommends-carousel">
    <div
      v-for="(item, index) in recommends"
      :key="`mobile-${item.href}`"
    >
      <RecommendCard
        :item="item"
        :index="index"
        :icon="getIcon(item.source)"
        card-class="sue-home-recommends-slider-item"
      />
    </div>
  </sue-carousel>

  <div v-else class="sue-home-recommends-container">
    <RecommendCard
      v-for="(item, index) in recommends"
      :key="`desktop-${item.href}`"
      :item="item"
      :index="index"
      :icon="getIcon(item.source)"
    />
  </div>
</template>

<style scoped>
.sue-home-recommends-container {
  display: flex;
  width: 100%;
  max-width: 100%;
  min-height: 178px;
  margin-inline: auto;
  box-sizing: border-box;
  column-gap: calc(var(--sue-padding-md) * 2);
  align-items: stretch;
  text-align: start;
}

.sue-home-recommends-container > :deep(*) {
  width: calc((100% - calc(var(--sue-margin-xxl) * 2)) / 3);
}

.sue-home-recommends-slider-item {
  margin: 0 var(--sue-margin);
}

.sue-home-recommends-carousel {
  width: 100%;
}

.sue-home-recommends-carousel :deep(.slick-dots.slick-dots-bottom) {
  bottom: -22px;
}

.sue-home-recommends-carousel :deep(.slick-dots.slick-dots-bottom li) {
  width: 6px;
  height: 6px;
  background: #e1eeff;
  border-radius: 50%;
}

.sue-home-recommends-carousel :deep(.slick-dots.slick-dots-bottom li button) {
  height: 6px;
  background: #e1eeff;
  border-radius: 50%;
}

.sue-home-recommends-carousel :deep(.slick-dots.slick-dots-bottom li.slick-active),
.sue-home-recommends-carousel :deep(.slick-dots.slick-dots-bottom li.slick-active button) {
  background: #4b9cff;
}

:deep(.sue-home-recommend-ribbon) {
  height: 100%;
}

:deep(.sue-home-recommend-ribbon > .sue-home-recommend-card) {
  height: 100%;
}
</style>
