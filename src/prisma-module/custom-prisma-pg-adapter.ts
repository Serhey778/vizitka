import { PrismaPg } from '@prisma/adapter-pg';
import type {
  SqlDriverAdapter,
  Transaction,
} from '@prisma/driver-adapter-utils';

export async function createSerializedAdapter(
  connectionString: string,
): Promise<SqlDriverAdapter> {
  const base = new PrismaPg({ connectionString });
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
