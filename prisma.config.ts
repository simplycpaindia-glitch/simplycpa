import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // process.env, not Prisma's env(): env() throws when the variable is missing, which
    // breaks `prisma generate` in postinstall on hosts that install before env vars
    // apply. Generating the client doesn't need a database; migrate/seed still do.
    url: process.env.DATABASE_URL ?? "",
  },
});
