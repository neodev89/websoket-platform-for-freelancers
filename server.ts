import { WebSocketServer } from "ws";
import { db } from "./db/db.ts";
import { freelanceData } from "./db/schema/freelance-data.ts";

const port = 8080;

// creo la websocket
const wss = new WebSocketServer({ port });
console.log(`Server avviato alla porta ${port}`);

wss.on("connection", async (socket) => {
    console.log("🔌 Nuovo client connesso");

    try {
        const users = await db.select().from(freelanceData);
        console.log("Utenti trovati:", users);
        // const result = await db.execute(`select current_database(), inet_server_addr(), inet_server_port();`);
        // console.log(result);

        socket.send("Benvenuto nella mia websocket");

        if (users.length === 0) {
            socket.send("Il db non ritorna nulla");
        } else {
            socket.send(JSON.stringify({
                type: "users",
                data: users,
            }));
        }

    } catch (err) {
        console.error("❌ Errore DB:", err);
        socket.send("Errore durante la lettura del DB");
    }

    // quando il client invia un messaggio...
    socket.on("message", (msg) => {
        const text = msg.toString();
        console.log(`Ricevuto il messaggio dal client che dice: ${text}`);

        // Echo al client
        socket.send(`Echo al client ${text}`);
    });

    //Quando il client si disconnette
    socket.on("close", () => {
        console.log("❌ Client disconnesso");
    });
});