import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    cli: "src/cli.ts",
  },
  format: ["esm"],
  platform: "node",
  target: "node18",
  splitting: false,
  sourcemap: false,
  clean: true,
  dts: false,
  noExternal: ["tinyglobby"],
});
