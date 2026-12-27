import { createServer } from "node:http";
import { Server } from "socket.io";
import app from "./app.js";
import { env } from "./config/env.js";
import { registerSocketHandlers } from "./sockets/index.js";
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: env.clientOrigin, methods: ["GET", "POST"] } });
registerSocketHandlers(io);
httpServer.listen(env.port, () => console.log(`MindBridge API listening on port ${env.port}`));
function shutdown() { io.close(); httpServer.close(); }
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
