import 'dotenv/config'
import { Client } from '@neondatabase/serverless'

const client = new Client({ connectionString: process.env.DIRECT_URL })

try {
  await client.connect()
  const res = await client.query('SELECT COUNT(*) FROM "User";')
  console.log(res.rows)
} catch (err) {
  console.error(err)
  process.exit(1)
} finally {
  await client.end()
}
