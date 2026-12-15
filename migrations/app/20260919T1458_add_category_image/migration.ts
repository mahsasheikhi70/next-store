#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/870f707f3c9f6b141a96527acad0c75965d7527928307f34aead0f496bcc1a34/contract';
import endContract from '../../snapshots/870f707f3c9f6b141a96527acad0c75965d7527928307f34aead0f496bcc1a34/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/c22ec40e191d2de8211b2ce3fd4cab255a62d8e424eb48736f4c260e8de62c89/contract';
import startContract from '../../snapshots/c22ec40e191d2de8211b2ce3fd4cab255a62d8e424eb48736f4c260e8de62c89/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'category',
        column: col('image', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
