import { pgTable, unique, serial, varchar, integer } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const users = pgTable("users", {
	id: serial().primaryKey().notNull(),
	email: varchar({ length: 255 }).notNull(),
	name: varchar({ length: 255 }).notNull(),
	age: integer().notNull(),
}, (table) => [
	unique("users_email_unique").on(table.email),
]);
