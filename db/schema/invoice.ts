import { numeric, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { registeredFreelanceUsers } from "./registered-freelance-users.ts";

export const invoices = pgTable(
    "invoices",
    {
        id: numeric('id').primaryKey(),
        createdAt: timestamp('created_at').defaultNow().notNull(),
        numInvoice: numeric('num_invoice').notNull(),
        taxable: text('taxable').notNull(),
        vat: text('vat').notNull(),
        total: text('total').notNull(),
        creationDate: timestamp('creation_date').defaultNow().notNull(),
        protocolNumb: numeric('protocol_numb').notNull(),
        taxIdCode: text('tax_id_code'),
        invoiceToken: text('invoice_token').notNull().references(
            () => registeredFreelanceUsers.id
        ),   
    }
);