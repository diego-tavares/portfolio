import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const root = import.meta.dirname;
const staticFiles = ["favicon.svg", "robots.txt", "sitemap.xml"];

function copyPortfolioMetadata() {
  return {
    name: "copy-portfolio-metadata",
    async closeBundle() {
      const output = resolve(root, "dist");
      await mkdir(output, { recursive: true });
      await Promise.all(staticFiles.map(file => copyFile(resolve(root, file), resolve(output, file))));
    },
  };
}

export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [copyPortfolioMetadata()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        systems: resolve(root, "systems.html"),
        demo: resolve(root, "demo.html"),
      },
    },
  },
});
