// Vite config of the showcase (`pnpm showcase`).
import { fileURLToPath } from 'node:url';

export default {
    root: fileURLToPath(new URL('./showcase', import.meta.url)),
    server: { host: '127.0.0.1', port: 5174, strictPort: true },
};
