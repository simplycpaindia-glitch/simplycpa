import "server-only";
import type { PrismaClient } from "@/generated/prisma/client";
import { store } from "@/lib/content-store/engine";

/**
 * The site has no database. `prisma` reads the content files in prisma/seed-data through
 * an in-memory store that answers the same queries (see src/lib/content-store). The
 * PrismaClient type is kept so every query is still type-checked against
 * prisma/schema.prisma; only reads work.
 */
export const prisma = store as unknown as PrismaClient;
