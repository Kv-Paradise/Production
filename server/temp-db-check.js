require('dotenv').config();
const { Client } = require('@neondatabase/serverless');

const client = new Client({ connectionString: process.env.DIRECT_URL });

async function main() {
  await client.connect();
  const res = await client.query('SELECT COUNT(*) FROM "User";');
  console.log(res.rows);
  await client.end();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
