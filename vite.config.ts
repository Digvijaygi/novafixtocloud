// vite.config.ts — supports both Cloudflare Workers (default) and Vercel (via BUILD_TARGET=vercel)
// @lovable.dev/vite-tanstack-config already includes:
//   tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//   componentTagger (dev-only), VITE_* env injection, @ path alias.
// Do NOT add those manually.

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const target = process.env.BUILD_TARGET;

export default defineConfig({
  tanstackStart: {
    target: target === "vercel" ? "server" : "cloudflare-workers",
    server: { entry: "server" },
  },
});
