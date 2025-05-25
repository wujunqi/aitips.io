import { config } from 'dotenv'
import { drizzle } from 'drizzle-orm/postgres-js'

config({ path: '.env' })

// Use a default database URL for build time
const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/default'

export let db = drizzle(DATABASE_URL)
