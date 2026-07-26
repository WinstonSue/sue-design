<script setup lang="ts">
import type { Sponsor, SponsorLocale } from '@/config/sponsors'
import { HeartOutlined } from '@sue/design-web-vue'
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
  <div class="yc-doc-sponsor-card">
    <div class="yc-doc-sponsor-card-body">
      <img
        :src="sponsor.logo"
        :alt="sponsor.name"
        class="yc-doc-sponsor-card-logo"
        draggable="false"
      >
      <div class="yc-doc-sponsor-card-info">
        <component
          :is="isSponsorLinkHttps ? 'a' : 'span'"
          v-bind="isSponsorLinkHttps ? { href: sponsor.opencollective, target: '_blank', rel: 'noreferrer' } : {}"
          class="yc-doc-sponsor-card-name"
        >
          {{ sponsor.name }}
        </component>
        <span class="yc-doc-sponsor-card-desc">
          {{ description }}
        </span>
      </div>
    </div>
    <div class="yc-doc-sponsor-card-footer">
      <span class="yc-doc-sponsor-card-label">
        <HeartOutlined class="yc-doc-sponsor-card-heart" />
        {{ isZh ? '赞助商' : 'Sponsor' }}
      </span>
      <div class="yc-doc-sponsor-card-actions">
        <yc-button
          type="link"
          size="small"
          class="yc-doc-sponsor-card-become"
          @click="goBecomeSponsor"
        >
          {{ isZh ? '成为赞助商' : 'Become a sponsor' }}
        </yc-button>
        <yc-button
          v-if="isWebsiteHttps"
          type="link"
          size="small"
          :href="websiteUrl"
          target="_blank"
          rel="noreferrer"
          class="yc-doc-sponsor-card-visit"
        >
          {{ isZh ? '访问官网 ->' : 'Visit website ->' }}
        </yc-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.yc-doc-sponsor-card {
  width: 320px;
  max-width: 320px;
}

.yc-doc-sponsor-card-body {
  display: flex;
  gap: 14px;
  margin-bottom: 12px;
}

.yc-doc-sponsor-card-logo {
  flex: none;
  width: 64px;
  height: 64px;
  padding: 8px;
  border: 1px solid var(--yc-color-border-secondary);
  border-radius: 14px;
  background: var(--yc-color-fill-quaternary);
  box-sizing: border-box;
  object-fit: contain;
}

.yc-doc-sponsor-card-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  min-width: 0;
}

.yc-doc-sponsor-card-name {
  color: var(--yc-color-text);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.yc-doc-sponsor-card-name:hover {
  color: var(--yc-color-primary);
}

.yc-doc-sponsor-card-desc {
  color: var(--yc-color-text-secondary);
  font-size: 13px;
  line-height: 1.5;
}

.yc-doc-sponsor-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.yc-doc-sponsor-card-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--yc-color-text-tertiary);
  font-size: 12px;
  white-space: nowrap;
}

.yc-doc-sponsor-card-heart {
  color: #ff4d4f;
  font-size: 12px;
}

.yc-doc-sponsor-card-actions {
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

.yc-doc-sponsor-card-become,
.yc-doc-sponsor-card-visit {
  height: 28px;
  padding-inline: 10px;
  font-size: 13px;
}

.yc-doc-sponsor-card-become {
  color: var(--yc-color-text-tertiary) !important;
}

.yc-doc-sponsor-card-visit {
  color: var(--yc-color-primary) !important;
}
</style>
