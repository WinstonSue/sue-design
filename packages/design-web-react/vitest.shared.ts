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
      alias: [
        { find: /^@w-sue\/design-web-react$/, replacement: r('components/index.ts') },
        { find: /^@w-sue\/design-web-react\/(.*)$/, replacement: r('components/$1') },
        { find: /^@w-sue\/cssinjs$/, replacement: r('../cssinjs/src/index.ts') },
        { find: /^@w-sue\/cssinjs\/(.*)$/, replacement: r('../cssinjs/src/$1') },
        { find: /\.(css|less)$/, replacement: 'identity-obj-proxy' },
      ],
    },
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
          inline: [/@rc-component/, /rc-/, /@ant-design/],
        },
      },
    },
  });
}
