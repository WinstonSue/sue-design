import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const resolveSrc = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@ylib/design-spec": resolveSrc("./packages/design-spec/src/index.ts"),
      "@ylib/design-ui-skill": resolveSrc("./packages/design-ui-skill/skill-assets/index.ts"),
      "@ylib/design-web-skill": resolveSrc("./packages/design-web-skill/skill-references/skill-assets/index.ts"),
    },
  },
  test: {
    include: ["packages/**/*.test.ts", "tests/**/*.test.ts"],
    environment: "node",
  },
});
