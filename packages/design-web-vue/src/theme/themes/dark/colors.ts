import { neutralPalette } from '../foundation.generated';
import type { GenerateColorMap, GenerateNeutralColorMap } from '../ColorMap'

import { generate } from '@ant-design/colors'
import { getAlphaColor, getSolidColor } from './colorAlgorithm'

export const generateColorPalettes: GenerateColorMap = (baseColor: string) => {
  const colors = generate(baseColor, { theme: 'dark', backgroundColor: '#181818' })
  return {
    1: colors[0]!,
    2: colors[1]!,
    3: colors[2]!,
    4: colors[3]!,
    5: colors[6]!,
    6: colors[5]!,
    7: colors[4]!,
    8: colors[6]!,
    9: colors[5]!,
    10: colors[4]!,
  } as const
}

export const generateNeutralColorPalettes: GenerateNeutralColorMap = (
  bgBaseColor: string,
  textBaseColor: string,
  shadowColor?: string,
) => {
  const p = neutralPalette.dark;
  const colorBgBase = bgBaseColor || p.bgBase;
  const colorTextBase = textBaseColor || p.textBase;
  const colorShadow = shadowColor || p.shadowBase;
  return {
    colorBgBase,
    colorTextBase,
    colorShadow,
    colorText: getAlphaColor(colorTextBase, p.text[0]),
    colorTextSecondary: getAlphaColor(colorTextBase, p.text[1]),
    colorTextTertiary: getAlphaColor(colorTextBase, p.text[2]),
    colorTextQuaternary: getAlphaColor(colorTextBase, p.text[3]),
    colorFill: getAlphaColor(colorTextBase, p.fill[0]),
    colorFillSecondary: getAlphaColor(colorTextBase, p.fill[1]),
    colorFillTertiary: getAlphaColor(colorTextBase, p.fill[2]),
    colorFillQuaternary: getAlphaColor(colorTextBase, p.fill[3]),
    colorBgSolid: getAlphaColor(colorTextBase, p.solid[0]),
    colorBgSolidHover: getAlphaColor(colorTextBase, p.solid[1]),
    colorBgSolidActive: getAlphaColor(colorTextBase, p.solid[2]),
    colorBgLayout: getSolidColor(colorBgBase, p.layout),
    colorBgContainer: getSolidColor(colorBgBase, p.container),
    colorBgElevated: getSolidColor(colorBgBase, p.elevated),
    colorBgSpotlight: getSolidColor(colorBgBase, p.spotlight),
    colorBgBlur: getAlphaColor(colorTextBase, p.fill[3]),
    colorBorder: getSolidColor(colorBgBase, p.border),
    colorBorderDisabled: getSolidColor(colorBgBase, p.border),
    colorBorderSecondary: getSolidColor(colorBgBase, p.borderSecondary),
    colorBgMask: getAlphaColor('#000', p.mask),
  };
};
