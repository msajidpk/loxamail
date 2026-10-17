import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const databaseUrl = process.env.DATABASE_URL;

const adapter = (() => {
  if (!databaseUrl) {
    return undefined;
  }

  const url = new URL(databaseUrl);

  return new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, "")),
    connectionLimit: 5,
  });
})();

if (!databaseUrl) {
  console.warn(
    "DATABASE_URL is not configured. Database-backed features are unavailable until the environment is configured.",
  );
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Prisma 7's generated types require a driver adapter (or an Accelerate URL),
// but the application must still boot with a warning when DATABASE_URL is
// missing — that case deliberately constructs the client without options.
type ClientOptions = NonNullable<ConstructorParameters<typeof PrismaClient>[0]>;

const clientOptions = adapter ? { adapter } : undefined;

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient(clientOptions as ClientOptions);

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
