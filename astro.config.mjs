// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
    // Static output - no SSR, pre-built HTML
    output: 'static',

    // Build configuration
    build: {
        // Assets folder
        assets: '_assets',
    },

    // Site URL (update for production)
    site: 'https://veloxtrip.com',

    integrations: [
        react(),
        tailwind()
    ]
});
