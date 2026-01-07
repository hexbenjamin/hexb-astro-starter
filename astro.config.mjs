// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  server: {
    allowedHosts: [
      "localhost",
      "192.168.0.*",
      "hexdeck.local",
      "astrolab.hexbenjam.in",
    ],
  },
});
