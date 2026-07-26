# Customized Validation

## Description (en-US)

Custom validation status display.

## Source

```vue
<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-form
    :label-col="{ xs: { span: 24 }, sm: { span: 6 } }"
    :wrapper-col="{ xs: { span: 24 }, sm: { span: 14 } }"
    style="max-width: 600px"
  >
    <yc-form-item
      label="Fail"
      validate-status="error"
      help="Should be combination of numbers & alphabets"
    >
      <yc-input placeholder="unavailable choice" />
    </yc-form-item>

    <yc-form-item label="Warning" validate-status="warning">
      <yc-input placeholder="Warning">
        <template #prefix>
          <SmileOutlined />
        </template>
      </yc-input>
    </yc-form-item>

    <yc-form-item
      label="Validating"
      has-feedback
      validate-status="validating"
      help="The information is being validated..."
    >
      <yc-input placeholder="I'm the content is being validated" />
    </yc-form-item>

    <yc-form-item label="Success" has-feedback validate-status="success">
      <yc-input placeholder="I'm the content" />
    </yc-form-item>

    <yc-form-item label="Error" has-feedback validate-status="error">
      <yc-date-picker style="width: 100%" />
    </yc-form-item>

    <yc-form-item label="Warning" has-feedback validate-status="warning">
      <yc-select
        placeholder="I'm Select"
        :options="[
          { label: 'Option 1', value: '1' },
          { label: 'Option 2', value: '2' },
        ]"
      />
    </yc-form-item>

    <yc-form-item label="Success" has-feedback validate-status="success">
      <yc-input-number style="width: 100%" />
    </yc-form-item>

    <yc-form-item label="Fail" validate-status="error" has-feedback>
      <yc-textarea allow-clear show-count />
    </yc-form-item>
  </yc-form>
</template>
```
