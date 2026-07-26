<docs lang="zh-CN">
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Form 的[语义化结构](#semantic-dom)样式。
</docs>

<docs lang="en-US">
You can customize the [semantic dom](#semantic-dom) style of Form by passing objects/functions through `classes` and `styles`.
</docs>

<script setup lang="ts">
import type { FormProps } from '@sue/design-web-vue'
import { reactive } from 'vue'

const classes = {
  root: 'form-demo-root',
}

const stylesObject: FormProps['styles'] = {
  label: {
    textAlign: 'end',
    color: '#333',
    fontWeight: 500,
  },
  content: {
    paddingInlineStart: '12px',
  },
}

const stylesFunction: FormProps['styles'] = (info) => {
  if (info.props.variant === 'filled') {
    return {
      root: {
        border: '1px solid #1677FF',
      },
      label: {
        textAlign: 'end',
        color: '#1677FF',
      },
      content: {
        paddingInlineStart: '12px',
      },
    } satisfies FormProps['styles']
  }
  return {}
}

const model = reactive({
  username: '',
  email: '',
})

const sharedProps: FormProps = {
  labelCol: { span: 4 },
  wrapperCol: { span: 20 },
  autoComplete: 'off',
  classes,
}
</script>

<template>
  <yc-form
    :model="model"
    v-bind="sharedProps"
    :styles="stylesObject"
  >
    <yc-form-item label="UserName" name="username" :rules="[{ required: true, message: 'Please enter username!' }]">
      <yc-input v-model:value="model.username" placeholder="Please enter username" />
    </yc-form-item>
    <yc-form-item label="Email" name="email" :rules="[{ required: true, message: 'Please enter email!' }]">
      <yc-input v-model:value="model.email" placeholder="Please enter email" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-space>
        <yc-button type="primary" html-type="submit">
          Submit
        </yc-button>
        <yc-button html-type="reset">
          Reset
        </yc-button>
      </yc-space>
    </yc-form-item>
  </yc-form>
  <yc-form
    :model="model"
    v-bind="sharedProps"
    :styles="stylesFunction"
    variant="filled"
  >
    <yc-form-item label="UserName" name="username" :rules="[{ required: true, message: 'Please enter username!' }]">
      <yc-input v-model:value="model.username" placeholder="Please enter username" />
    </yc-form-item>
    <yc-form-item label="Email" name="email" :rules="[{ required: true, message: 'Please enter email!' }]">
      <yc-input v-model:value="model.email" placeholder="Please enter email" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-space>
        <yc-button type="primary" html-type="submit">
          Submit
        </yc-button>
        <yc-button html-type="reset">
          Reset
        </yc-button>
      </yc-space>
    </yc-form-item>
  </yc-form>
</template>

<style scoped>
.form-demo-root {
  padding: var(--yc-padding);
  max-width: 800px;
  margin-top: 32px;
  background-color: var(--yc-color-bg-container);
  border-radius: var(--yc-border-radius);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
