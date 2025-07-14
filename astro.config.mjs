// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Enable React to support React JSX components.
  integrations: [react()],
  // Enable Tailwind CSS to support Tailwind CSS classes.
  vite: { plugins: [tailwindcss()] },
});
