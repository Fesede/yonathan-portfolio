const PrismaClient = require('@prisma/client').PrismaClient as new (options?: {
  log?: ('error' | 'warn' | 'info' | 'query')[];
}) => any;

const globalForPrisma = globalThis as unknown as {
  prisma: InstanceType<typeof PrismaClient> | undefined;
  process?: {
    env?: {
      NODE_ENV?: string;
    };
  };
};

const nodeEnv = globalForPrisma.process?.env?.NODE_ENV;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: nodeEnv === 'development' ? ['error', 'warn'] : ['error'],
  });

if (nodeEnv !== 'production') {
  globalForPrisma.prisma = prisma;
}