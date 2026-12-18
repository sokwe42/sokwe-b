import { defineConfig } from "vitest/config";
import { transformWithOxc } from "vite";
import path from "node:path";

export default defineConfig({
  plugins: [
    // The app keeps its React components in .js files. Next compiles JSX in
    // them, but Vite only does so for .jsx/.tsx, so compile them here for tests.
    {
      name: "jsx-in-js",
      enforce: "pre",
      async transform(code, id) {
        if (id.includes("/node_modules/") || !/\.js$/.test(id)) return null;
        return transformWithOxc(code, id, { lang: "jsx", jsx: { runtime: "automatic" } });
      },
    },
  ],
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    exclude: ["node_modules", ".next"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
});
