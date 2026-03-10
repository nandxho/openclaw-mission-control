import { Pool, PoolClient, QueryResult } from 'pg'

let pool: Pool | null = null

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
      ssl: process.env.NODE_ENV === 'production'
        ? { rejectUnauthorized: false }
        : false,
    })

    pool.on('error', (err) => {
      console.error('[DB] Unexpected error on idle client:', err.message)
    })

    pool.on('connect', () => {
      if (process.env.NODE_ENV !== 'production') {
        console.debug('[DB] New client connected')
      }
    })
  }
  return pool
}

export async function query<T extends object = Record<string, unknown>>(
  sql: string,
  params?: unknown[]
): Promise<T[]> {
  const result: QueryResult<T> = await getPool().query(sql, params)
  return result.rows
}

export async function queryOne<T extends object = Record<string, unknown>>(
  sql: string,
  params?: unknown[]
): Promise<T | null> {
  const rows = await query<T>(sql, params)
  return rows[0] ?? null
}

export async function execute(sql: string, params?: unknown[]): Promise<number> {
  const result = await getPool().query(sql, params)
  return result.rowCount ?? 0
}

export async function transaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await getPool().connect()
  try {
    await client.query('BEGIN')
    const result = await fn(client)
    await client.query('COMMIT')
    return result
  } catch (err) {
    await client.query('ROLLBACK')
    throw err
  } finally {
    client.release()
  }
}

export async function healthCheck(): Promise<{ ok: boolean; latencyMs?: number }> {
  const start = Date.now()
  try {
    await query('SELECT 1')
    return { ok: true, latencyMs: Date.now() - start }
  } catch {
    return { ok: false }
  }
}

export async function paginate<T extends object>(
  sql: string,
  params: unknown[],
  countSql: string,
  countParams: unknown[]
): Promise<{ rows: T[]; total: number }> {
  const [rows, countResult] = await Promise.all([
    query<T>(sql, params),
    queryOne<{ count: string }>(countSql, countParams),
  ])
  return { rows, total: parseInt(countResult?.count ?? '0', 10) }
}
