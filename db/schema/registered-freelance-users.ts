export const dynamic = "force-static";

import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const registeredFreelanceUsers = pgTable(
    'register_freelance_data_table',
    {
        createdAt: timestamp('created_at').notNull().defaultNow(),
        email: text('email').notNull(),
        id: text('id').notNull().primaryKey(),
        password: text('password').notNull(),
    }
);

