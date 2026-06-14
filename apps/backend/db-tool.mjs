import fs from "fs";
import path from "path";
import pg from "pg";

let url = process.env.DATABASE_URL;
if (!url) {
  try {
    const envFile = fs.readFileSync(path.resolve(process.cwd(), ".env"), "utf8");
    const m = envFile.match(/^DATABASE_URL=(.*)$/m);
    if (m) url = m[1].trim();
  } catch (e) {}
}
if (!url) { console.error("DATABASE_URL not found"); process.exit(1); }

const isLocal = url.includes("localhost") || url.includes("127.0.0.1");
const client = new pg.Client({ connectionString: url, ssl: isLocal ? false : { rejectUnauthorized: false } });
const cmd = process.argv[2];

async function main() {
  await client.connect();
  if (cmd === "wipe") {
    await client.query("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
    console.log("Database wiped (public schema reset).");
  } else if (cmd === "synckey") {
    const res = await client.query("SELECT token FROM api_key WHERE type = 'publishable' LIMIT 1;");
    const token = res.rows[0] && res.rows[0].token;
    if (!token) { console.error("No publishable key found."); process.exit(1); }
    const envPath = path.resolve(process.cwd(), "../storefront/.env.local");
    let env = "";
    try { env = fs.readFileSync(envPath, "utf8"); } catch (e) {}
    const line = "NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=" + token;
    if (/^NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=.*$/m.test(env)) {
      env = env.replace(/^NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=.*$/m, line);
    } else {
      if (env.length && !env.endsWith("\n")) env += "\n";
      env += line + "\n";
    }
    fs.writeFileSync(envPath, env);
    console.log("Synced publishable key into storefront/.env.local");
  } else { console.error("Usage: node db-tool.mjs [wipe|synckey]"); process.exit(1); }
  await client.end();
}
main().catch((e) => { console.error(e); process.exit(1); });
