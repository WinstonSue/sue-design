<docs lang="zh-CN">
一个带有远程搜索、防抖、请求顺序控制和加载状态的多选示例。
</docs>

<docs lang="en-US">
A complete multiple select sample with remote search, debounce fetch, ajax callback order flow, and loading state.
</docs>

<script setup lang="ts">
import { debounce } from 'es-toolkit'
import { shallowRef } from 'vue'

interface UserValue {
  label: string
  value: string
  avatar?: string
}

const value = shallowRef<UserValue[]>([])
const options = shallowRef<UserValue[]>([])
const fetching = shallowRef(false)

let fetchId = 0

const MOCK_USERS: UserValue[] = [
  { label: 'Alice', value: '1', avatar: '/demo/avatar.svg' },
  { label: 'Bob', value: '2', avatar: '/demo/avatar-2.svg' },
  { label: 'Carol', value: '3', avatar: '/demo/avatar-3.svg' },
  { label: 'David', value: '4', avatar: '/demo/avatar.svg' },
  { label: 'Ellen', value: '5', avatar: '/demo/avatar-2.svg' },
]

async function fetchUserList(username: string): Promise<UserValue[]> {
  const keyword = username.toLowerCase()
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(
        MOCK_USERS.filter(
          user => user.label.toLowerCase().includes(keyword) || user.value.includes(keyword),
        ),
      )
    }, 240)
  })
}

const debounceFetcher = debounce((val: string) => {
  fetchId += 1
  const currentFetchId = fetchId
  options.value = []
  fetching.value = true

  fetchUserList(val).then((newOptions) => {
    if (currentFetchId !== fetchId) {
      return
    }
    options.value = newOptions
    fetching.value = false
  })
}, 300)

function handleSearch(val: string) {
  debounceFetcher(val)
}
</script>

<template>
  <sue-select
    v-model:value="value"
    mode="multiple"
    label-in-value
    show-search
    :filter-option="false"
    placeholder="Select users"
    style="width: 100%"
    :options="options"
    @search="handleSearch"
  >
    <template #notFoundContent>
      <sue-spin v-if="fetching" size="small" />
      <span v-else>No results found</span>
    </template>
    <template #optionRender="{ option }">
      <div style="display: flex; align-items: center">
        <sue-avatar v-if="option.data.avatar" :src="option.data.avatar" style="margin-right: 8px" />
        {{ option.data.label }}
      </div>
    </template>
  </sue-select>
</template>
