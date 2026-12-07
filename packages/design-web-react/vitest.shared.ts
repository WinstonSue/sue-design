import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type UserConfig } from 'vitest/config';

const r = (p: string) => resolve(__dirname, p);

export function reactProject(options: {
  name: string;
  environment: 'jsdom' | 'node';
  include: string[];
  exclude?: string[];
}): UserConfig {
  return defineConfig({
    root: r('.'),
    plugins: [react()],
    resolve: {
      mainFields: ['module', 'main'],
      alias: [
        { find: '@', replacement: r('../../apps/docs-react/src') },
        { find: /^antd$/, replacement: r('../../apps/docs-react/src/antd-compat.ts') },
        { find: /^@w-sue\/design-web-react$/, replacement: r('components/index.ts') },
        { find: /^@w-sue\/design-web-react\/(.*)$/, replacement: r('components/$1') },
        { find: /^@w-sue\/cssinjs$/, replacement: r('../cssinjs/src/index.ts') },
        { find: /^@w-sue\/cssinjs\/(.*)$/, replacement: r('../cssinjs/src/$1') },
        { find: /\.(css|less)$/, replacement: 'identity-obj-proxy' },
      ],
    },
    ssr: { resolve: { mainFields: ['module', 'main'] } },
    test: {
      name: options.name,
      globals: true,
      environment: options.environment,
      setupFiles: [r('vitest.setup.ts')],
      include: options.include,
      exclude: ['**/node_modules/**', '**/dist/**', ...(options.exclude ?? [])],
      environmentOptions: {
        jsdom: { url: 'http://localhost' },
      },
      server: {
        deps: {
          // Vendored Mentions and its CommonJS menu both use the native context.
          inline: [/^(?!.*\/@rc-component\/mentions\/lib\/).*(?:@rc-component|rc-|@ant-design)/],
          external: [/@rc-component\/mentions\/lib\//],
        },
      },
    },
  });
}
