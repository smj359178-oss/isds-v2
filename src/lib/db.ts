import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

/* در توسعه کوئری‌ها لاگ می‌شوند؛ در تولید فقط خطاها و هشدارها */
const logLevels: ('query' | 'error' | 'warn')[] =
  process.env.NODE_ENV === 'production' ? ['error', 'warn'] : ['query']

export const db = globalForPrisma.prisma ?? new PrismaClient({ log: logLevels })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
