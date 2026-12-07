interface PrimaryButtonTheme {
  colorPrimary: string;
  colorPrimaryHover: string;
  colorPrimaryActive: string;
  colorTextLightSolid: string;
  primaryColor?: string;
}

export function getPrimaryButtonBackgrounds({
  colorPrimary,
  colorPrimaryHover,
  colorPrimaryActive,
  colorTextLightSolid,
  primaryColor,
}: PrimaryButtonTheme) {
  const backgrounds = {
    primaryBg: colorPrimary,
    primaryHoverBg: colorPrimaryHover,
    primaryActiveBg: colorPrimaryActive,
  };

  // Give the stock blue palettes a readable white label in every state. Keep
  // the supplied foreground and backgrounds together for customized themes.
  if (primaryColor !== undefined || colorTextLightSolid !== '#fff') {
    return backgrounds;
  }

  if (
    colorPrimary === '#1677ff' && colorPrimaryHover === '#4096ff' && colorPrimaryActive === '#0958d9'
  ) {
    return { ...backgrounds, primaryBg: '#1261db', primaryHoverBg: '#126bdb' };
  }

  if (
    colorPrimary === '#1669dc' && colorPrimaryHover === '#3c89e8' && colorPrimaryActive === '#1756ae'
  ) {
    return { ...backgrounds, primaryHoverBg: '#226fde' };
  }

  return backgrounds;
}
