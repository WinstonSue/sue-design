<docs lang="zh-CN">
匹配内容列表为异步返回时。
</docs>

<docs lang="en-US">
async.
</docs>

<script setup lang="ts">
import type { MentionsOptionProps } from '@w-sue/design-web-vue'
import { debounce } from 'es-toolkit'
import { computed, shallowRef } from 'vue'

interface SearchUser {
  login: string
  avatar_url: string
}

const loading = shallowRef(false)
const users = shallowRef<SearchUser[]>([])
let fetchId = 0

const MOCK_USERS: SearchUser[] = [
  { login: 'alice', avatar_url: '/demo/avatar.svg' },
  { login: 'bob', avatar_url: '/demo/avatar-2.svg' },
  { login: 'carol', avatar_url: '/demo/avatar-3.svg' },
  { login: 'david', avatar_url: '/demo/avatar.svg' },
  { login: 'ellen', avatar_url: '/demo/avatar-2.svg' },
]

async function fetchUsers(search: string): Promise<SearchUser[]> {
  const keyword = search.toLowerCase()
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(MOCK_USERS.filter(user => user.login.includes(keyword)))
    }, 240)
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
