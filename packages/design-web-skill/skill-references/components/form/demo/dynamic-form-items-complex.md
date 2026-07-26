# Complex Dynamic Form Item

## Description (en-US)

Complex nested dynamic form items.

## Source

```vue
<script setup lang="ts">
import { CloseOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

interface SubItem { first: string, second: string }

interface Item { name: string, list: SubItem[] }

const model = reactive<{ items: Item[] }>({
  items: [
    { name: '', list: [{ first: '', second: '' }] },
  ],
})

function addItem() {
  model.items.push({ name: '', list: [{ first: '', second: '' }] })
}

function removeItem(index: number) {
  model.items.splice(index, 1)
}

function addSubItem(index: number) {
  model.items[index].list.push({ first: '', second: '' })
}

function removeSubItem(itemIndex: number, subIndex: number) {
  model.items[itemIndex].list.splice(subIndex, 1)
}
</script>

<template>
  <yc-form
    name="dynamic_form_complex"
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 18 }"
    style="max-width: 600px"
  >
    <div style="display: flex; row-gap: 16px; flex-direction: column">
      <yc-card
        v-for="(item, index) in model.items"
        :key="`item-${index}`"
        size="small"
        :title="`Item ${index + 1}`"
        :extra="null"
      >
        <template #extra>
          <CloseOutlined @click="removeItem(index)" />
        </template>

        <yc-form-item :name="['items', index, 'name']" label="Name">
          <yc-input v-model:value="item.name" />
        </yc-form-item>

        <yc-form-item label="List">
          <div style="display: flex; flex-direction: column; row-gap: 16px">
            <yc-space
              v-for="(subItem, subIndex) in item.list"
              :key="`sub-${index}-${subIndex}`"
              align="baseline"
            >
              <yc-form-item no-style :name="['items', index, 'list', subIndex, 'first']">
                <yc-input v-model:value="subItem.first" placeholder="first" />
              </yc-form-item>
              <yc-form-item no-style :name="['items', index, 'list', subIndex, 'second']">
                <yc-input v-model:value="subItem.second" placeholder="second" />
              </yc-form-item>
              <CloseOutlined @click="removeSubItem(index, subIndex)" />
            </yc-space>
            <yc-button type="dashed" block @click="addSubItem(index)">
              + Add Sub Item
            </yc-button>
          </div>
        </yc-form-item>
      </yc-card>

      <yc-button type="dashed" block @click="addItem">
        + Add Item
      </yc-button>
    </div>

    <yc-form-item no-style>
      <div>
        <pre>{{ JSON.stringify(model, null, 2) }}</pre>
      </div>
    </yc-form-item>
  </yc-form>
</template>
```
