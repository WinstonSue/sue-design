<template>
  <sue-flex gap="small" vertical>
    <sue-config-provider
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
      <sue-flex wrap gap="small">
        <sue-button type="text">
          TEXT
        </sue-button>
        <sue-button type="primary">
          CONTAINED
        </sue-button>
        <sue-button>OUTLINED</sue-button>
      </sue-flex>
      <sue-flex wrap gap="small">
        <sue-button type="text" disabled>
          TEXT
        </sue-button>
        <sue-button type="primary" disabled>
          CONTAINED
        </sue-button>
        <sue-button disabled>
          OUTLINED
        </sue-button>
      </sue-flex>
      <sue-flex wrap gap="small">
        <sue-button type="text" size="small">
          TEXT
        </sue-button>
        <sue-button type="primary" size="small">
          CONTAINED
        </sue-button>
        <sue-button size="small">
          OUTLINED
        </sue-button>
      </sue-flex>
    </sue-config-provider>
    <sue-config-provider
      :theme="{
        token: {
          colorPrimary: '#FF0000',
        },
      }"
    >
      <sue-flex gap="small" wrap>
        <sue-button type="text">
          Text
        </sue-button>
        <sue-button type="link">
          Link
        </sue-button>
        <sue-button color="primary" variant="text">
          Primary Text
        </sue-button>
        <sue-button color="primary" variant="link">
          Primary Link
        </sue-button>
      </sue-flex>
    </sue-config-provider>
    <sue-config-provider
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
      <sue-flex gap="small" vertical align="start">
        <sue-button>Default Button</sue-button>
        <sue-button shape="round">
          Default Button
        </sue-button>
        <sue-button size="large">
          Default Button
        </sue-button>
        <sue-button shape="round" size="large">
          Default Button
        </sue-button>
        <sue-button size="small">
          Default Button
        </sue-button>
        <sue-button shape="round" size="small">
          Default Button
        </sue-button>
      </sue-flex>
    </sue-config-provider>
  </sue-flex>
</template>
