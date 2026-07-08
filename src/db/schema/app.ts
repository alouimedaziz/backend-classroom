import { relations } from 'drizzle-orm';
import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

// Base timestamp object for reusable audit fields
const timestamps = {
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()).notNull()
};

export const departments = pgTable("departments", {
    id: integer("id").primaryKey().notNull().generatedAlwaysAsIdentity(), // Fixed: Added ()
    code: varchar("code", { length: 50 }).notNull().unique(),             // Fixed: Removed duplicate .notNull()
    description: varchar("description", { length: 200 }),
    name: varchar('name', { length: 100 }).notNull(),
    ...timestamps
});

export const subjects = pgTable("subjects", {
    id: integer("id").primaryKey().notNull().generatedAlwaysAsIdentity(), // Fixed: Added ()
    department_id: integer("department_id").notNull().references(() => departments.id, { onDelete: 'restrict' }),
    description: varchar("description", { length: 200 }),
    name: varchar('name', { length: 100 }).notNull(),
    ...timestamps
});
export const departmentRelations = relations(departments, ({ many }) => ({subjects: many(subjects)}));
export const subjectsRelations = relations(subjects, ({ one }) => ({department: one(departments, { fields: [subjects.department_id], references: [departments.id] })}));
export type Department = typeof departments.$inferSelect;
export type newDepartment = typeof departments.$inferInsert;
export type Subject = typeof subjects.$inferSelect;
export type newSubject = typeof subjects.$inferInsert;