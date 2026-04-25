import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const expenses = sqliteTable('expenses', {
  id: text('id').primaryKey(),
  amount: integer('amount').notNull(), // in cents
  category: text('category').notNull(),
  description: text('description').notNull(),
  date: text('date').notNull(), // ISO date string
  idempotencyKey: text('idempotency_key').unique(),
  createdAt: text('created_at').notNull(), // ISO timestamp
});
