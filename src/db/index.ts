import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

const databaseUrl = process.env.DATABASE_URL || 'postgres://placeholder:placeholder@localhost:5432/placeholder';

const pool = new Pool({
  connectionString: databaseUrl,
});

export const db = drizzle(pool, { schema });

export * from './schema';
