import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import contactHandler from './api/contact';
export default defineConfig(({ mode }) => ({
  server: {
    allowedHosts: [
      'c382-2401-4900-8ff2-33b3-864-f7ed-c329-bdfe.ngrok-free.app',
    ],
  },
  plugins: [
    react(),
    tailwind(),
    {
      name: 'portfolio-contact-dev',
      configureServer(server) {
        const env = loadEnv(mode, process.cwd(), [
          'RESEND_',
          'CONTACT_',
          'UPSTASH_',
        ]);
        for (const [key, value] of Object.entries(env))
          process.env[key] ??= value;
        server.middlewares.use('/api/contact', (request, response) => {
          void contactHandler(request, response);
        });
      },
    },
  ],
}));
