import { fileURLToPath } from 'node:url';
import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { reactAlias } from './reactAlias.ts';

export default defineConfig({
    base: './',
    // React Compiler memoizes components and hooks automatically (ADR-020). The core has none.
    plugins: [
        react(),
        babel({
            presets: [reactCompilerPreset()],
            exclude: [/[\\/]node_modules[\\/]/, /[\\/]packages[\\/]core[\\/]/],
        }),
    ],
    resolve: {
        alias: {
            // Patched legacy deps still require('path'); give them the same POSIX module (ADR-005).
            path: fileURLToPath(import.meta.resolve('path-browserify')),
            'common-components': fileURLToPath(new URL('../../common-components', import.meta.url)),
            ...reactAlias,
        },
    },
    optimizeDeps: {
        // Babel reads process.env flags when it loads. The build replaces process.env with {}, but
        // the dev pre-bundling only replaces process.env.NODE_ENV; give it the same define.
        rolldownOptions: { transform: { define: { 'process.env': '{}' } } },
    },
    server: { host: '127.0.0.1', port: 5173, strictPort: true },
    preview: { host: '127.0.0.1', port: 4173, strictPort: true },
    build: { target: 'es2023', sourcemap: true },
});
