<script setup lang="ts">
import { computed } from 'vue'
import { useMobile } from '@/composables/mobile'
import { useCommercialSponsors } from '@/composables/sponsors'
import { getSponsorUrl } from '@/config/sponsors'
import { useAppStore } from '@/stores/app'
import SponsorCard from './SponsorCard.vue'

const appStore = useAppStore()
const { isMobile } = useMobile()
const { homeSponsors } = useCommercialSponsors()
const sponsorLocale = computed(() => appStore.locale === 'zh-CN' ? 'cn' : 'en')
const popoverTrigger = computed(() => isMobile.value ? ['click'] : ['hover', 'focus'])
</script>

<template>
  <div v-if="homeSponsors.length" class="sue-home-banner-sponsors">
    <span v-if="!isMobile" class="sue-home-banner-sponsors-label">Sponsors</span>
    <template v-for="(sponsor, index) in homeSponsors" :key="sponsor.name">
      <div v-if="index > 0" class="sue-home-banner-sponsors-divider" />
      <sue-popover
        placement="top"
        :trigger="popoverTrigger"
        :arrow="{ pointAtCenter: true }"
        destroy-on-hidden
      >
        <template #content>
          <SponsorCard :sponsor="sponsor" :locale="sponsorLocale" />
        </template>
        <button
          v-if="isMobile"
          type="button"
          class="sue-home-banner-sponsor-item sue-home-banner-sponsor-button"
          :aria-label="sponsor.name"
        >
          <img :src="sponsor.logo" :alt="sponsor.name" class="sue-home-banner-sponsor-logo">
        </button>
        <a
          v-else
          :href="getSponsorUrl(sponsor, sponsorLocale)"
          target="_blank"
          rel="noreferrer"
          class="sue-home-banner-sponsor-item"
        >
          <img :src="sponsor.logo" :alt="sponsor.name" class="sue-home-banner-sponsor-logo">
          <span class="sue-home-banner-sponsor-name">{{ sponsor.name }}</span>
        </a>
      </sue-popover>
    </template>
  </div>
</template>

<style scoped>
.sue-home-banner-sponsors {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 20px;
  border-top: 1px solid var(--sue-color-border-secondary);
}

.sue-home-banner-sponsors-label {
  margin-inline-end: 16px;
  color: var(--sue-color-text-quaternary);
  font-size: 11px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  white-space: nowrap;
}

.sue-home-banner-sponsor-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 8px;
  color: var(--sue-color-text-secondary);
  text-decoration: none;
  transition: background-color var(--sue-motion-duration-fast);
}

.sue-home-banner-sponsor-button {
  border: 0;
  background: transparent;
  appearance: none;
  cursor: pointer;
  font: inherit;
}

.sue-home-banner-sponsor-item:hover {
  background: var(--sue-color-fill-secondary);
}

.sue-home-banner-sponsor-logo {
  width: 22px;
  height: 22px;
  border: 1px solid var(--sue-color-border-secondary);
  border-radius: 50%;
  background: var(--sue-color-bg-container);
  object-fit: contain;
}

.sue-home-banner-sponsor-name {
  color: var(--sue-color-text-secondary);
  font-size: 13px;
  font-weight: 500;
}

.sue-home-banner-sponsors-divider {
  width: 1px;
  height: 16px;
  margin: 0 4px;
  background: var(--sue-color-border-secondary);
}
</style>
