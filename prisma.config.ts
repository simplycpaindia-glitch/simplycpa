import { defineConfig } from "prisma/config";

// There is no database. prisma/schema.prisma is kept only to generate the TypeScript types
// that the in-memory content store (src/lib/content-store) is checked against.
export default defineConfig({
  schema: "prisma/schema.prisma",
});
