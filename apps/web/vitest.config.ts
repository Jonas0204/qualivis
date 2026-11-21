import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineProject } from 'vitest/config';
import { reactAlias } from './reactAlias.ts';

export default defineProject({
    // Tests run the compiled components, like the app (ADR-020).
    plugins: [
        react(),
        babel({
            presets: [reactCompilerPreset()],
            exclude: [/[\\/]node_modules[\\/]/, /[\\/]packages[\\/]core[\\/]/],
        }),
    ],
    resolve: { alias: reactAlias },
    test: {
        name: 'web',
        environment: 'jsdom',
        include: ['src/**/*.test.{ts,tsx}'],
        setupFiles: ['./src/test/setup.ts'],
    },
});
