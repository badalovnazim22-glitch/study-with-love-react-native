import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const studySessions = sqliteTable('study_sessions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  subject: text('subject').notNull(),
  durationSeconds: integer('duration_seconds').notNull(),
  completedAt: integer('completed_at', { mode: 'timestamp' }).notNull(),
});

export const plannerTasks = sqliteTable('planner_tasks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  notes: text('notes'),
  dueAt: integer('due_at', { mode: 'timestamp' }),
  isCompleted: integer('is_completed', { mode: 'boolean' }).notNull().default(false),
});