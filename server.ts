import WebSocket, { WebSocketServer } from "ws";
import { db } from "./db/db.ts";
import { invoices } from "./db/schema/invoice.ts";
import { asc, eq } from "drizzle-orm";


type AuthedSocket = WebSocket & {
  userToken: string;
}

const port = 8080;

// creo la websocket
const wss = new WebSocketServer({ port });
console.log(`Server avviato alla porta ${port}`);

wss.on("connection", (socket: AuthedSocket) => {
    console.log("🔌 Nuovo client connesso");

    socket.on("message", async (msg) => {
        const payload = JSON.parse(msg.toString());
        console.log("Messaggio iniziale: ", msg.toString());

        // 1️⃣ Autenticazione
        if (payload.type === "auth") {
            const token = payload.data;
            socket.userToken = token;

            // Risposta di conferma
            socket.send(JSON.stringify({
                type: "auth:ok",
                token,
            }));

            // 2️⃣ Invio delle fatture filtrate per utente
            const userInvoices = await db
                .select()
                .from(invoices)
                .where(eq(invoices.invoiceToken, token))
                .orderBy(asc(invoices.protocolNumb))
            ;

            console.log("Utenti trovati:", userInvoices);

            socket.send(JSON.stringify({
                type: "invoices",
                data: userInvoices,
            }));

            return;
        }
    });

    socket.on("close", () => {
        console.log("❌ Client disconnesso");
    });
});
