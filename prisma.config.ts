import { config } from "dotenv";
import { defineConfig, env } from "prisma/config";

// Load the same env files as Next.js: .env.local first, then .env as fallback.
config({ path: [".env.local", ".env"], quiet: true });

// The Prisma CLI (migrate, db push, studio) needs a direct, non-pooled
// connection to Supabase, so it uses DIRECT_URL (port 5432).
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DIRECT_URL"),
  },
});
