// Vite config of the showcase. It runs with the web app's Vite (`pnpm showcase`), as this folder is
// no package and has no node_modules of its own.
import { fileURLToPath } from 'node:url';
import { reactAlias } from '../apps/web/reactAlias';

export default {
    root: fileURLToPath(new URL('./showcase', import.meta.url)),
    resolve: { alias: reactAlias },
    server: { host: '127.0.0.1', port: 5174, strictPort: true },
};
