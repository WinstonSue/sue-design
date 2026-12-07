<script setup lang="ts">
import { nextTick, ref, useId } from 'vue'
import { Alert, Button, ConfigProvider, Select } from '@w-sue/design-web-vue'

const selectId = useId()
const dialog = ref<HTMLDialogElement>()
const confirm = ref<HTMLDialogElement>()
const portal = ref<HTMLDivElement>()
const select = ref<{ focus: () => void }>()
const opener = ref<{ $el: HTMLButtonElement }>()
const confirmOpener = ref<{ $el: HTMLButtonElement }>()
const open = ref(false)
const saved = ref(false)
const options = [{ value: 'list', label: 'List' }, { value: 'grid', label: 'Grid' }]

function getPopupContainer(trigger?: HTMLElement) {
  return portal.value ?? trigger?.closest('dialog') ?? document.body
}

function dismissSelect(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    event.stopPropagation()
    open.value = false
    void nextTick(() => select.value?.focus())
  }
}

function save() {
  saved.value = true
  confirm.value?.close()
}
</script>

<template>
  <Button ref="opener" @click="dialog?.showModal()">Open preferences</Button>
  <dialog ref="dialog" aria-label="Preferences" style="overflow: visible; width: min(360px, calc(100vw - 48px))"
    @close.self="opener?.$el.focus()" @keydown.capture="dismissSelect">
    <div style="max-height: min(240px, 50dvh); overflow-y: auto">
      <h2>Preferences</h2>
      <p>Choose the view to open when you enter the workspace.</p>
      <ConfigProvider :get-popup-container="getPopupContainer">
        <label :for="selectId">Default view</label>
        <Select :id="selectId" ref="select" :open="open" @open-change="open = $event" :virtual="false" default-value="list" :options="options" />
      </ConfigProvider>
    </div>
    <div ref="portal">
      <div v-if="saved" role="status"><Alert type="success" title="Preference saved" /></div>
    </div>
    <Button ref="confirmOpener" @click="confirm?.showModal()">Save preferences</Button>
    <Button @click="dialog?.close()">Close preferences</Button>
    <dialog ref="confirm" aria-label="Confirm preferences" @close="confirmOpener?.$el.focus()">
      <p>Apply this default view?</p>
      <Button type="primary" @click="save">Confirm save</Button>
      <Button @click="confirm?.close()">Cancel</Button>
    </dialog>
  </dialog>
</template>
