// Prisma 7 reads the connection URL here instead of from schema.prisma.
// The CLI (db push, migrate) uses it; the app connects through the libSQL
// driver adapter in src/lib/db.ts. The default is the local SQLite file
// the site has always used (db/custom.db).
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL?.trim() || "file:./db/custom.db",
  },
});
