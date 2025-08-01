import { pgTable, serial, text, integer } from 'drizzle-orm/pg-core'
import {varchar, numeric, timestamp } from "drizzle-orm/pg-core";


export const expenses = pgTable('expenses', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(),
  amount: integer('amount').notNull(),
  category: text('category').notNull(),
  createdAt: text('created_at').notNull(),
})


export const incomes = pgTable("incomes", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});