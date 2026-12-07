import { defineConfig } from 'cypress';

export default defineConfig({
  video: true,
  env: { demoPassword: process.env.PAWCONNECT_DEMO_PASSWORD },
  e2e: {
    baseUrl: 'http://127.0.0.1:5173'
  }
});
