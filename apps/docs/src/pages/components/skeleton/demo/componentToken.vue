<template>
  <yc-config-provider
    :theme="{
      components: {
        Skeleton: {
          blockRadius: 30,
          titleHeight: 50,
          gradientFromColor: '#222',
          gradientToColor: '#444',
          paragraphMarginTop: 30,
          paragraphLiHeight: 30,
        },
      },
    }"
  >
    <yc-skeleton loading active />
  </yc-config-provider>
</template>
