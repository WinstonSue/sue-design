import { describe, expect, it } from 'vitest';
import getDesignToken from '../getDesignToken';
import darkAlgorithm from '../themes/dark';
import { shadowLayers } from '../themes/foundation.generated';

describe('foundation elevation', () => {
  it('composes tertiary hairline and soft projections', () => {
    expect(shadowLayers.boxShadowTertiary.map(layer => layer.role)).toEqual(['hairline', 'drop', 'drop']);
    const token = getDesignToken();
    expect(token.boxShadowTertiary).toContain('0 0 0 1px rgba(0,0,0,0.08)');
    expect(token.boxShadowTertiary).toContain('0 4px 16px 0 rgba(0,0,0,0.08)');
  });
  it('uses white dark hairlines and black projections independently of text', () => {
    const token = getDesignToken({ algorithm: darkAlgorithm, token: { colorTextBase: '#ff0000' } });
    expect(token.boxShadow).toContain('rgba(255,255,255,0.12)');
    expect(token.boxShadow).toContain('rgba(0,0,0,0.3)');
    expect(token.boxShadow).not.toContain('rgba(255,0,0');
  });
  it('honors custom shadow colors and opacity without recoloring the hairline', () => {
    const token = getDesignToken({ token: { colorShadow: 'rgba(255,0,0,0.5)' } });
    expect(token.boxShadow).toContain('rgba(255,0,0,0.06)');
    expect(token.boxShadow).toContain('rgba(0,0,0,0.08)');
  });
});
