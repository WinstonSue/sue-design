<docs lang="zh-CN">
匹配内容列表为异步返回时。
</docs>

<docs lang="en-US">
async.
</docs>

<script setup lang="ts">
import type { MentionsOptionProps } from '@sue/design-web-vue'
import { debounce } from 'es-toolkit'
import { computed, shallowRef } from 'vue'

interface SearchUser {
  login: string
  avatar_url: string
}

const loading = shallowRef(false)
const users = shallowRef<SearchUser[]>([])
let fetchId = 0

async function fetchUsers(search: string): Promise<SearchUser[]> {
  return fetch(`https://dummyjson.com/users/search?q=${encodeURIComponent(search)}`)
    .then(res => res.json())
    .then((res) => {
      const items = Array.isArray(res?.users) ? res.users : []
      return items.slice(0, 10).map((item: any) => ({
        login: item.username ?? item.firstName ?? 'user',
        avatar_url: item.image ?? '',
      }))
    })
}

const debounceFetcher = debounce((search: string) => {
  fetchId += 1
  const currentFetchId = fetchId
  loading.value = true
  users.value = []

  fetchUsers(search)
    .then((items) => {
      if (currentFetchId !== fetchId) {
        return
      }
      loading.value = false
      users.value = items
    })
    .catch(() => {
      if (currentFetchId !== fetchId) {
        return
      }
      loading.value = false
      users.value = []
    })
}, 800)

const options = computed<MentionsOptionProps[]>(() => {
  return users.value.map(({ login, avatar_url: avatar }) => ({
    key: login,
    value: login,
    class: 'mentions-demo-dynamic-option',
    label: avatar,
  }))
})

function handleSearch(search: string) {
  if (!search) {
    loading.value = false
    users.value = []
    return
  }
  debounceFetcher(search)
}
</script>

<template>
  <sue-mentions
    style="width: 100%"
    :loading="loading"
    :options="options"
    @search="handleSearch"
  >
    <template #labelRender="{ option }">
      <img :draggable="false" :src="option.label as string" :alt="option.value">
      <span>{{ option.value }}</span>
    </template>
  </sue-mentions>
</template>

<style>
.mentions-demo-dynamic-option-content {
  display: inline-flex;
  align-items: center;
}

.mentions-demo-dynamic-option img {
  width: 20px;
  height: 20px;
  margin-inline-end: 8px;
}
</style>
