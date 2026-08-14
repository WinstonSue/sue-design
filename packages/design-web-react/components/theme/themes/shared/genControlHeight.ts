import type { HeightMapToken, SeedToken } from '../../interface';

const genControlHeight = (token: SeedToken): HeightMapToken => {
  const { controlHeight } = token;

  return {
    controlHeightSM: controlHeight - 4,
    controlHeightXS: controlHeight * 0.5,
    controlHeightLG: controlHeight + 4,
  };
};

export default genControlHeight;
