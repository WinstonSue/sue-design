<script setup lang="ts">
import { computed, ref } from 'vue'
import { Button, ConfigProvider, Input, Menu, Popconfirm, Tabs, theme } from '@w-sue/design-web-vue'

const dark = ref(false)
const selected = ref('preferences')
const saved = ref(false)
const record = ref<'current' | 'trash' | 'deleted'>('current')
const canUndo = ref(false)
const controlHeight = 34
const tabs = [{ key: 'display', label: 'Display' }, { key: 'files', label: 'Files' }]
const appearance = computed(() => dark.value ? 'dark' : 'light')
const items = computed(() => [
  { type: 'group' as const, label: 'Personal', children: [
    { key: 'preferences', label: 'Preferences', 'aria-current': selected.value === 'preferences' ? 'page' as const : undefined },
  ] },
  { type: 'group' as const, label: 'Workspace', children: [
    { key: 'trash', label: 'Trash', 'aria-current': selected.value === 'trash' ? 'page' as const : undefined },
  ] },
])
</script>

<template>
  <ConfigProvider :theme="{
    algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: { controlHeight },
    components: {
      Button: { primaryColor: '#fff', primaryBg: '#4338ca', primaryHoverBg: '#4f46e5', primaryActiveBg: '#3730a3' },
    },
  }">
    <section :data-appearance="appearance" :style="{ colorScheme: appearance, display: 'grid', gap: '12px' }">
      <h1>Settings</h1>
      <label><input v-model="dark" type="checkbox"> Dark theme</label>
      <div v-if="selected === 'preferences'" style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center">
        <!-- Scope legacy rules to the native control itself. -->
        <select class="example-native-control" aria-label="Native status" :style="{ height: `${controlHeight}px`, font: 'inherit' }">
          <option value="all">All statuses</option>
        </select>
        <Input aria-label="Filter settings" placeholder="Filter settings" style="width: 180px" />
        <Button type="primary" @click="saved = true">Apply settings</Button>
      </div>
      <nav aria-label="Settings sections">
        <Menu :selected-keys="[selected]" @select="({ key }) => selected = String(key)" mode="inline" :items="items" />
      </nav>
      <section v-if="selected === 'preferences'">
        <h2>Preferences</h2>
        <Tabs :items="tabs">
          <template #contentRender="{ item }">
            <template v-if="item.key === 'display'">
            <h3>Workspace defaults</h3>
            <p v-if="saved" role="status">Preferences saved</p>
          </template>
            <template v-else>
            <h3>Sample report</h3>
            <Button v-if="record === 'current'" @click="record = 'trash'; canUndo = true">Move to trash</Button>
            <template v-if="canUndo">
              <span role="status">Sample report moved to trash</span>
              <Button @click="record = 'current'; canUndo = false">Undo</Button>
            </template>
          </template>
          </template>
        </Tabs>
      </section>
      <section v-else>
        <h2>Trash</h2>
        <p>Restored records return to their original location. Permanent deletion cannot be undone.</p>
        <template v-if="record === 'trash'">
          <h3>Sample report</h3>
          <Button @click="record = 'current'; canUndo = false">Restore</Button>
          <Popconfirm title="Permanently delete Sample report?" @confirm="record = 'deleted'; canUndo = false">
            <Button danger>Permanently delete</Button>
          </Popconfirm>
        </template>
      </section>
    </section>
  </ConfigProvider>
</template>
