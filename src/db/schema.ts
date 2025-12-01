
import { integer, pgTable, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from '@hono/zod-openapi';

export const tasksTable = pgTable("tasks", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    done: boolean().notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(() => new Date()),
});

export const selectTasksSchema = createSelectSchema(tasksTable);
export const insertTasksSchema = createInsertSchema(tasksTable, {
    name: (schema) => schema.min(1).max(255),
    done: (schema) => schema.default(false),
}).omit({ 
    id: true, 
    createdAt: true, 
    updatedAt: true 
});

export const insertTasksOpenAPISchema = z.object({
    name: z.string().min(1).max(255).openapi({ example: 'Learn Hono' }),
    done: z.boolean().default(false).openapi({ example: false }),
}).openapi({ 
    description: 'Task creation data' 
});

export const selectTasksOpenAPISchema = z.object({
    id: z.number().openapi({ example: 1 }),
    name: z.string().openapi({ example: 'Learn Hono' }),
    done: z.boolean().openapi({ example: false }),
    createdAt: z.string().datetime().openapi({ example: '2025-12-01T10:00:00Z' }),
    updatedAt: z.string().datetime().nullable().openapi({ example: '2025-12-01T11:00:00Z' }),
}).openapi({ 
    description: 'Task data' 
});