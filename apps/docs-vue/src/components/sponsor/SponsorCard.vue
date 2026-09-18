<script setup lang="ts">
import { Heart } from '@lucide/vue'
import type { Sponsor, SponsorLocale } from '@/config/sponsors'
import { Heart } from '@sue/design-web-vue'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { getSponsorDescription, getSponsorUrl } from '@/config/sponsors'

const props = defineProps<{
  sponsor: Sponsor
  locale: SponsorLocale
}>()

const router = useRouter()
const isZh = computed(() => props.locale === 'cn')
const websiteUrl = computed(() => getSponsorUrl(props.sponsor, props.locale))
const description = computed(() => getSponsorDescription(props.sponsor, props.locale))
const isWebsiteHttps = computed(() => /^https:\/\//i.test(websiteUrl.value))
const isSponsorLinkHttps = computed(() => /^https:\/\//i.test(props.sponsor.opencollective))

function goBecomeSponsor() {
  router.push({
    path: isZh.value ? '/sponsor-cn' : '/sponsor',
    query: { tab: 'enterprise' },
  })
}
</script>

<template>
  <div class="sue-doc-sponsor-card">
    <div class="sue-doc-sponsor-card-body">
      <img
        :src="sponsor.logo"
        :alt="sponsor.name"
        class="sue-doc-sponsor-card-logo"
        draggable="false"
      >
      <div class="sue-doc-sponsor-card-info">
        <component
          :is="isSponsorLinkHttps ? 'a' : 'span'"
          v-bind="isSponsorLinkHttps ? { href: sponsor.opencollective, target: '_blank', rel: 'noreferrer' } : {}"
          class="sue-doc-sponsor-card-name"
        >
          {{ sponsor.name }}
        </component>
        <span class="sue-doc-sponsor-card-desc">
          {{ description }}
        </span>
      </div>
    </div>
    <div class="sue-doc-sponsor-card-footer">
      <span class="sue-doc-sponsor-card-label">
        <Heart class="sue-doc-sponsor-card-heart" />
        {{ isZh ? '赞助商' : 'Sponsor' }}
      </span>
      <div class="sue-doc-sponsor-card-actions">
        <sue-button
          type="link"
          size="small"
          class="sue-doc-sponsor-card-become"
          @click="goBecomeSponsor"
        >
          {{ isZh ? '成为赞助商' : 'Become a sponsor' }}
        </sue-button>
        <sue-button
          v-if="isWebsiteHttps"
          type="link"
          size="small"
          :href="websiteUrl"
          target="_blank"
          rel="noreferrer"
          class="sue-doc-sponsor-card-visit"
        >
          {{ isZh ? '访问官网 ->' : 'Visit website ->' }}
        </sue-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sue-doc-sponsor-card {
  width: 320px;
  max-width: 320px;
}

.sue-doc-sponsor-card-body {
  display: flex;
  gap: 14px;
  margin-bottom: 12px;
}

.sue-doc-sponsor-card-logo {
  flex: none;
  width: 64px;
  height: 64px;
  padding: 8px;
  border: 1px solid var(--sue-color-border-secondary);
  border-radius: 14px;
  background: var(--sue-color-fill-quaternary);
  box-sizing: border-box;
  object-fit: contain;
}

.sue-doc-sponsor-card-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  min-width: 0;
}

.sue-doc-sponsor-card-name {
  color: var(--sue-color-text);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.sue-doc-sponsor-card-name:hover {
  color: var(--sue-color-primary);
}

.sue-doc-sponsor-card-desc {
  color: var(--sue-color-text-secondary);
  font-size: 13px;
  line-height: 1.5;
}

.sue-doc-sponsor-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sue-doc-sponsor-card-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--sue-color-text-tertiary);
  font-size: 12px;
  white-space: nowrap;
}

.sue-doc-sponsor-card-heart {
  color: #ff4d4f;
  font-size: 12px;
}

.sue-doc-sponsor-card-actions {
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

.sue-doc-sponsor-card-become,
.sue-doc-sponsor-card-visit {
  height: 28px;
  padding-inline: 10px;
  font-size: 13px;
}

.sue-doc-sponsor-card-become {
  color: var(--sue-color-text-tertiary) !important;
}

.sue-doc-sponsor-card-visit {
  color: var(--sue-color-primary) !important;
}
</style>
