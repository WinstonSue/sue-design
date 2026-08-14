import theme from '../components/theme';

describe('control height map', () => {
  it('derives control heights with a 4px interval', () => {
    const token = theme.getDesignToken();
    expect(token.controlHeightSM).toBe(28);
    expect(token.controlHeight).toBe(32);
    expect(token.controlHeightLG).toBe(36);
  });
});
