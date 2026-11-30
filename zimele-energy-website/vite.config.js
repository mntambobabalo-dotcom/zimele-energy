import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function redirectAdmin(server) {
  server.middlewares.use((request, response, next) => {
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname !== '/admin') return next();
    response.writeHead(302, { Location: `/admin/${url.search}` });
    response.end();
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'zimele-admin-entry',
      configureServer: redirectAdmin,
      configurePreviewServer: redirectAdmin,
    },
  ],
  build: {
    rolldownOptions: {
      input: {
        site: fileURLToPath(new URL('./index.html', import.meta.url)),
        admin: fileURLToPath(new URL('./admin/index.html', import.meta.url)),
      },
    },
  },
  // Relative asset URLs let the built site run in an Afrihost subfolder too.
  base: './',
  server: { host: '0.0.0.0', allowedHosts: ['terminal.local'] },
});
