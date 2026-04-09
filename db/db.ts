import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { registeredFreelanceUsers } from "./schema/registered-freelance-users.ts";
import { freelanceData } from "./schema/freelance-data.ts";
import { invoices } from "./schema/invoice.ts";

// console.log("--- DEBUG CONNESSIONE ---");
// console.log("HOST:", process.env.SUPABASE_HOST);
// console.log("USER:", process.env.SUPABASE_USER);
// console.log("--------------------------");

const pool = new Pool({
    host: process.env.SUPABASE_HOST!,
    port: 6543,
    user: process.env.SUPABASE_USER!,
    password: process.env.SUPABASE_DB_PASSWORD!,
    database: process.env.SUPABASE_DATABASE!,
    ssl: { rejectUnauthorized: false },
});

export const db = drizzle(
    pool,
    {
        schema: {
            registeredFreelanceUsers,
            freelanceData,
            invoices,
        }
    }
);