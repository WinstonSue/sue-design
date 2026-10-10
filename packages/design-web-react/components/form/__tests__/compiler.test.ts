import fs from 'node:fs';
import path from 'node:path';

describe('Form source constraints', () => {
  const files = [
    '../FormItem/index.tsx',
    '../FormList.tsx',
    '../hooks/useFormItemStatus.ts',
    '../hooks/useFormWarning.ts',
  ] as const;

  it.each(files)('%s does not opt out of memoization with use no memo', (file) => {
    const source = fs.readFileSync(path.resolve(__dirname, file), 'utf8');
    expect(source).not.toContain("'use no memo'");
    expect(source).not.toContain('"use no memo"');
  });
});
