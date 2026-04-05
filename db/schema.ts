import { sql } from 'drizzle-orm';
import { integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

export const starterEntries = sqliteTable(
  'starter_entries',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    slug: text('slug').notNull(),
    title: text('title').notNull(),
    summary: text('summary'),
    status: text('status').notNull().default('draft'),
    createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
    updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`),
  },
  (table) => ({
    slugUnique: uniqueIndex('idx_starter_entries_slug').on(table.slug),
  }),
);

export type StarterEntry = typeof starterEntries.$inferSelect;
export type NewStarterEntry = typeof starterEntries.$inferInsert;
