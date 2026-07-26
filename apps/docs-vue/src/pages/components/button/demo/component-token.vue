<template>
  <yc-flex gap="small" vertical>
    <yc-config-provider
      :theme="{
        components: {
          Button: {
            algorithm: true,
            colorPrimary: '#1976d2',
            controlHeight: 36,
            primaryShadow:
              '0 3px 1px -2px rgba(0,0,0,0.2), 0 2px 2px 0 rgba(0,0,0,0.14), 0 1px 5px 0 rgba(0,0,0,0.12)',
            fontWeight: 500,
            defaultBorderColor: 'rgba(25, 118, 210, 0.5)',
            colorText: '#1976d2',
            defaultColor: '#1976d2',
            borderRadius: 4,
            colorTextDisabled: 'rgba(0, 0, 0, 0.26)',
            colorBgContainerDisabled: 'rgba(0, 0, 0, 0.12)',
            contentFontSizeSM: 12,
          },
        },
      }"
    >
      <yc-flex wrap gap="small">
        <yc-button type="text">
          TEXT
        </yc-button>
        <yc-button type="primary">
          CONTAINED
        </yc-button>
        <yc-button>OUTLINED</yc-button>
      </yc-flex>
      <yc-flex wrap gap="small">
        <yc-button type="text" disabled>
          TEXT
        </yc-button>
        <yc-button type="primary" disabled>
          CONTAINED
        </yc-button>
        <yc-button disabled>
          OUTLINED
        </yc-button>
      </yc-flex>
      <yc-flex wrap gap="small">
        <yc-button type="text" size="small">
          TEXT
        </yc-button>
        <yc-button type="primary" size="small">
          CONTAINED
        </yc-button>
        <yc-button size="small">
          OUTLINED
        </yc-button>
      </yc-flex>
    </yc-config-provider>
    <yc-config-provider
      :theme="{
        token: {
          colorPrimary: '#FF0000',
        },
      }"
    >
      <yc-flex gap="small" wrap>
        <yc-button type="text">
          Text
        </yc-button>
        <yc-button type="link">
          Link
        </yc-button>
        <yc-button color="primary" variant="text">
          Primary Text
        </yc-button>
        <yc-button color="primary" variant="link">
          Primary Link
        </yc-button>
      </yc-flex>
    </yc-config-provider>
    <yc-config-provider
      :theme="{
        components: {
          Button: {
            paddingInline: 100,
            paddingInlineLG: 150,
            paddingInlineSM: 50,
          },
        },
      }"
    >
      <yc-flex gap="small" vertical align="start">
        <yc-button>Default Button</yc-button>
        <yc-button shape="round">
          Default Button
        </yc-button>
        <yc-button size="large">
          Default Button
        </yc-button>
        <yc-button shape="round" size="large">
          Default Button
        </yc-button>
        <yc-button size="small">
          Default Button
        </yc-button>
        <yc-button shape="round" size="small">
          Default Button
        </yc-button>
      </yc-flex>
    </yc-config-provider>
  </yc-flex>
</template>
