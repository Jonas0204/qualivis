import { defineProject, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

// The plugins and aliases of the app: tests run the compiled components (ADR-020).
export default mergeConfig(
    viteConfig,
    defineProject({
        test: {
            name: 'web',
            environment: 'jsdom',
            // One jsdom per worker instead of one per file; files stay isolated.
            pool: 'vmThreads',
            include: ['src/**/*.test.{ts,tsx}'],
            setupFiles: ['./src/test/setup.ts'],
        },
    })
);
