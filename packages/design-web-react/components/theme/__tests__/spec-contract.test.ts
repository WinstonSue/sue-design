import { describe, it, expect } from 'vitest';
import { genCalc } from '@ant-design/cssinjs';
import { tokens } from '../../../../design-spec/spec-assets/tokens';
import getDesignToken from '../getDesignToken';
import darkAlgorithm from '../themes/dark';
import { prepareComponentToken as Alert } from '../../alert/style/index';
import { prepareComponentToken as Button } from '../../button/style/token';
import { prepareComponentToken as Card } from '../../card/style/index';
import { prepareComponentToken as DatePicker } from '../../date-picker/style/token';
import { prepareComponentToken as Dropdown } from '../../dropdown/style/index';
import { prepareComponentToken as Flex } from '../../flex/style/index';
import { prepareComponentToken as Form } from '../../form/style/index';
import { initComponentToken as Input } from '../../input/style/token';
import { prepareComponentToken as Layout } from '../../layout/style/index';
import { prepareComponentToken as Menu } from '../../menu/style/index';
import { prepareComponentToken as Modal } from '../../modal/style/index';
import { prepareComponentToken as Segmented } from '../../segmented/style/index';
import { prepareComponentToken as Pagination } from '../../pagination/style/index';
import { prepareComponentToken as Select } from '../../select/style/token';
import { prepareComponentToken as Table } from '../../table/style/index';
import { prepareComponentToken as Tabs } from '../../tabs/style/index';
import { prepareComponentToken as Tag } from '../../tag/style/index';
import { prepareComponentToken as Tooltip } from '../../tooltip/style/index';

const factories = { Alert, Button, Card, DatePicker, Dropdown, Flex, Form, Input, Layout, Menu, Modal, Segmented, Pagination, Select, Table, Tabs, Tag, Tooltip };
// Normalize equivalent CSS spellings; preserve numbers with full runtime precision.
function normalized(value: unknown): unknown {
  if (typeof value !== 'string') return value;
  return value.replace(/#[0-9a-f]{3,6}\b/gi, hex => {
    const h = hex.length === 4 ? hex.slice(1).split('').map(c => c + c).join('') : hex.slice(1);
    return `rgb(${parseInt(h.slice(0,2),16)},${parseInt(h.slice(2,4),16)},${parseInt(h.slice(4,6),16)})`;
  }).replace(/\s+/g, '');
}
function assertGroup(actual: Record<string, unknown>, expected: Record<string, unknown>) {
  for (const [key, value] of Object.entries(expected)) {
    if (typeof value === 'number') expect(actual[key], key).toBeCloseTo(value, 9);
    else expect(normalized(actual[key]), key).toEqual(normalized(value));
  }
}

describe('design-spec runtime contract', () => {
  it.each(['light', 'dark'] as const)('%s aliases match the spec', mode => {
    const actual = getDesignToken(mode === 'dark' ? { algorithm: darkAlgorithm } : undefined);
    assertGroup(actual as unknown as Record<string, unknown>, {
      ...tokens.aliasTokens, ...(mode === 'dark' ? tokens.darkAliasTokens : {}),
    });
  });
  it('continues deriving custom seed colors, corners and brand palettes', () => {
    for (const algorithm of [undefined, darkAlgorithm]) {
      const actual = getDesignToken({ algorithm, token: {
        colorBgBase: '#202020', colorTextBase: '#eeeeee', colorPrimary: '#ff0000', borderRadius: 6,
      } });
      expect(actual.colorBgBase).toBe('#202020');
      expect(actual.colorText).toMatch(/rgba\(238,\s*238,\s*238,/);
      expect(actual.colorBgContainer).not.toBe(algorithm ? '#181818' : '#ffffff');
      expect(actual.borderRadiusSM).toBe(4);
      expect(actual.borderRadiusLG).toBe(8);
      expect(actual.colorPrimaryBg).not.toBe(tokens.aliasTokens.colorPrimaryBg);
      expect(actual.boxShadow).toMatch(/rgba\(255,\s*255,\s*255,\s*0\.12\)/);
    }
    expect(getDesignToken({ token: { motion: false } }).motionDurationSlow).toBe('0s');
  });
  it.each(['light', 'dark'] as const)('%s neutral interaction preserves focus and selection', mode => {
    const alias = getDesignToken(mode === 'dark' ? { algorithm: darkAlgorithm } : undefined);
    const input = { ...alias, calc: genCalc('js', new Set()), max: Math.max, min: Math.min };
    const resolve = (factory: unknown): Record<string, unknown> => {
      if (typeof factory !== 'function') throw new Error('Expected component factory');
      return factory(input);
    };
    const button = resolve(Button);
    expect(button.defaultHoverColor).toBe(alias.colorText);
    expect(button.defaultActiveBorderColor).toBe(alias.colorTextQuaternary);
    expect(button.defaultHoverBg).toMatch(/^#[0-9a-f]{6}$/);
    expect(button.defaultActiveBg).not.toBe(button.defaultHoverBg);
    for (const [name, value] of Object.entries(button)) {
      if (name.endsWith('Shadow') || name.endsWith('ShadowColor')) expect(value, name).toBe('none');
    }
    for (const factory of [Input, Select, DatePicker]) {
      const component = resolve(factory);
      expect(component.hoverBorderColor).toBe(alias.colorTextQuaternary);
      expect(component.activeBorderColor).toBe(alias.colorPrimary);
      expect(component.activeShadow ?? component.activeOutlineColor).toContain(alias.controlOutline);
    }
    expect(resolve(Segmented).trackBg).toBe(alias.colorFillSecondary);
    expect(resolve(Segmented).itemSelectedColor).toBe(alias.colorPrimary);
    expect(resolve(Menu).darkItemBg).toBe('#181818');
    expect(resolve(Menu).darkSubMenuItemBg).toBe('#0d0d0d');
    expect(resolve(Layout).triggerBg).toBe('#212121');
  });
  it('component defaults match the spec', () => {
    const alias = getDesignToken();
    const input = { ...alias, calc: genCalc('js', new Set()), max: Math.max, min: Math.min };
    for (const [name, expected] of Object.entries(tokens.componentTokens)) {
      const factory = factories[name as keyof typeof factories];
      if (typeof factory !== 'function') throw new Error(`Missing factory: ${name}`);
      const actual = { ...alias, ...factory(input as never) };
      assertGroup(actual as unknown as Record<string, unknown>, expected);
    }
  });
});
