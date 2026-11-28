import { loadEnvConfig } from "@next/env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

loadEnvConfig(process.cwd());

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

async function main(): Promise<void> {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });

  try {
    const [result] = await prisma.$queryRaw<Array<{ ok: number }>>`select 1 as ok`;
    const profiles = await prisma.profile.count();

    console.log(
      JSON.stringify({
        connected: result?.ok === 1,
        profiles,
      }),
    );
  } finally {
    await prisma.$disconnect();
  }
}

void main();
