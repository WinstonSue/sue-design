import { describe, expect, it } from 'vitest';

import defaultAlgorithm from '../themes/default';
import darkAlgorithm from '../themes/dark';
import seedToken from '../themes/seed';
import { shadowLayers } from '../themes/shadowLayers.generated';
import formatToken from '../util/alias';

function aliasOf(algorithm: typeof defaultAlgorithm, seed = seedToken) {
  const map = algorithm(seed);
  return formatToken({ ...map, override: {} } as any);
}

describe('shadow layers from design-spec', () => {
  it('uses the spec tertiary alphas for the default theme', () => {
    expect(shadowLayers.boxShadowTertiary.map((layer) => layer.alpha)).toEqual([0.03, 0.02, 0.02]);
    const token = aliasOf(defaultAlgorithm);
    expect(token.boxShadowTertiary.replace(/\s+/g, '')).toContain('rgba(0,0,0,0.03)');
    expect(token.boxShadowTertiary.replace(/\s+/g, '')).toContain('rgba(0,0,0,0.02)');
  });

  it('keeps deriving shadows for a custom primary and a dark theme', () => {
    const custom = aliasOf(defaultAlgorithm, { ...seedToken, colorPrimary: '#ff0000' });
    const dark = aliasOf(darkAlgorithm);
    expect(custom.colorPrimary).not.toBe(aliasOf(defaultAlgorithm).colorPrimary);
    expect(dark.boxShadowTertiary).not.toBe(aliasOf(defaultAlgorithm).boxShadowTertiary);
    const alphas = [...dark.boxShadowTertiary.matchAll(/,\s*([\d.]+)\)/g)].map((match) => Number(match[1]));
    expect(alphas).toHaveLength(3);
    expect(alphas[0] / 0.03).toBeCloseTo(alphas[1] / 0.02, 5);
    expect(alphas[1]).toBeCloseTo(alphas[2], 5);
  });
});
