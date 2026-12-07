import React, { useState } from 'react';
import { ColorPicker, Space } from '@w-sue/design-web-react';
import type { ColorPickerProps, GetProp } from '@w-sue/design-web-react';

type Color = Extract<GetProp<ColorPickerProps, 'value'>, string | { cleared: any }>;

/**
 * React ColorPicker has no `valueFormat` prop (Vue-only).
 * Demo uses `format` + string values to show the same output formats.
 */
const App: React.FC = () => {
  const [hexValue, setHexValue] = useState<Color>('#1677ff');
  const [rgbValue, setRgbValue] = useState<Color>('rgb(22, 119, 255)');
  const [hsbValue, setHsbValue] = useState<Color>('hsb(215, 91%, 100%)');

  const toDisplay = (color: Color, kind: 'hex' | 'rgb' | 'hsb') => {
    if (typeof color === 'string') {
      return color;
    }
    if (kind === 'hex') {
      return color?.toHexString?.() ?? String(color);
    }
    if (kind === 'rgb') {
      return color?.toRgbString?.() ?? String(color);
    }
    return color?.toHsbString?.() ?? String(color);
  };

  return (
    <Space wrap size="large">
      <Space vertical size={8}>
        <span>HEX String</span>
        <ColorPicker format="hex" value={hexValue} onChange={setHexValue} />
        <span>value: {toDisplay(hexValue, 'hex')}</span>
      </Space>

      <Space vertical size={8}>
        <span>RGB String</span>
        <ColorPicker format="rgb" value={rgbValue} onChange={setRgbValue} />
        <span>value: {toDisplay(rgbValue, 'rgb')}</span>
      </Space>

      <Space vertical size={8}>
        <span>HSB String</span>
        <ColorPicker format="hsb" value={hsbValue} onChange={setHsbValue} />
        <span>value: {toDisplay(hsbValue, 'hsb')}</span>
      </Space>
    </Space>
  );
};

export default App;
