import type { PresetColorType, SeedToken } from '../internal';
import { specSeedTokens } from './seedTokens.generated';

export const defaultPresetColors: PresetColorType = {
  blue: '#1677FF',
  purple: '#722ED1',
  cyan: '#13C2C2',
  green: '#52C41A',
  magenta: '#EB2F96',
  pink: '#EB2F96',
  red: '#F5222D',
  orange: '#FA8C16',
  yellow: '#FADB14',
  volcano: '#FA541C',
  geekblue: '#2F54EB',
  gold: '#FAAD14',
  lime: '#A0D911',
};

const seedToken: SeedToken = {
  // preset color palettes (package-local; React keeps `pink` allowlisted)
  ...defaultPresetColors,
  // SSOT: @w-sue/design-spec seedTokens (@generated seedTokens.generated.ts)
  ...specSeedTokens,
};

export default seedToken;
