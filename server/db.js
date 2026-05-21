import { config } from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { PrismaClient } from './src/generated/prisma/index.js'
import { PrismaNeon } from '@prisma/adapter-neon'

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: join(__dirname, '.env') });

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL ?? process.env.DIRECT_URL,
})

export const prisma = new PrismaClient({ adapter })
