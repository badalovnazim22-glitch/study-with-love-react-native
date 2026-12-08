import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',
  schema: './src/database/schema/index.ts',
  out: './drizzle',
  driver: 'expo',
  dbCredentials: { url: './study-with-love.db' },
});