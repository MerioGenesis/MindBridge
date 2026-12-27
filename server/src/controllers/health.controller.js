import { checkDatabaseConnection } from "../config/database.js";
export async function getHealth(_req, res) {
  let database = "unavailable";
  try { await checkDatabaseConnection(); database = "connected"; } catch { /* DB may not be configured yet. */ }
  res.json({ success: true, data: { status: "ok", database, timestamp: new Date().toISOString() } });
}
