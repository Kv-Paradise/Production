import 'dotenv/config'
import { PrismaClient } from './generated/prisma'
import { PrismaNeon } from '@prisma/adapter-neon'

const conn = process.env.DATABASE_URL ?? process.env.DIRECT_URL
if (!conn) {
  throw new Error('Missing required environment variable: DATABASE_URL or DIRECT_URL')
}

const usedVar = conn === process.env.DATABASE_URL ? 'DATABASE_URL' : 'DIRECT_URL'
console.debug(`[db] using connection from ${usedVar}`)

const adapter = new PrismaNeon({
  connectionString: conn,
})

export const prisma = new PrismaClient({ adapter })