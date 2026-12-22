import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    form: "src/form/index.ts",
    table: "src/table/index.ts",
    utils: "src/utils/index.ts",
  },
  dts: {
    // Remove once `typescript` is no longer aliased to TypeScript 6
    generator: "tsgo",
    tsgo: { moduleUrl: import.meta.resolve("@typescript/native") },
  },
  tsconfig: "tsconfig.lib.json",
  sourcemap: true,
  unbundle: true,
});
