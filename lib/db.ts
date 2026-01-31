import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

const connectionString = process.env.DATABASE_URL!;

// Create adapter ONCE
const adapter = new PrismaPg({ connectionString });

// Extend global type
const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

// Create Prisma client OR reuse existing one
export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter,
    });

// Save client in global (only in dev)
if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}