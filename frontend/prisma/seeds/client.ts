import { loadEnvConfig } from "@next/env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";

loadEnvConfig(process.cwd());

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

export const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

export async function runAsScript(task: () => Promise<void>): Promise<void> {
  try {
    await task();
  } finally {
    await prisma.$disconnect();
  }
}
