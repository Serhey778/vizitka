import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import type {
  SqlDriverAdapter,
  Transaction,
} from '@prisma/driver-adapter-utils';

export async function createSerializedAdapter(
  connectionString: string,
): Promise<SqlDriverAdapter> {
  const pool = new Pool({
    connectionString,
    max: 10,
    connectionTimeoutMillis: 5_000,
    idleTimeoutMillis: 30_000,
    statement_timeout: 15_000,
  });
  const base = new PrismaPg(pool);

  const adapter = await base.connect();

  const originalStartTransaction = adapter.startTransaction.bind(adapter);

  adapter.startTransaction = async (isolationLevel?) => {
    const tx: Transaction = await originalStartTransaction(isolationLevel);
    let queue = Promise.resolve();

    const serialize = <T>(fn: () => Promise<T>): Promise<T> => {
      const result = queue.then(fn, fn);
      queue = result.then(
        () => undefined,
        () => undefined,
      );
      return result;
    };

    const originalQueryRaw = tx.queryRaw.bind(tx);
    const originalExecuteRaw = tx.executeRaw.bind(tx);

    tx.queryRaw = (query) => serialize(() => originalQueryRaw(query));
    tx.executeRaw = (query) => serialize(() => originalExecuteRaw(query));

    return tx;
  };

  return adapter;
}
