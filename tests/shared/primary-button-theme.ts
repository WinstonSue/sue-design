export const primaryButtonColors = {
  foreground: [27, 45, 69],
  normal: [220, 231, 252],
  hover: [184, 213, 252],
  pressed: [159, 192, 255],
}

const rgb = (channels: number[]) => `rgb(${channels.join(', ')})`

export const primaryButtonTheme = {
  token: {
    colorPrimary: rgb(primaryButtonColors.normal),
    colorPrimaryHover: rgb(primaryButtonColors.hover),
    colorPrimaryActive: rgb(primaryButtonColors.pressed),
  },
  components: {
    Button: { primaryColor: rgb(primaryButtonColors.foreground) },
  },
}
