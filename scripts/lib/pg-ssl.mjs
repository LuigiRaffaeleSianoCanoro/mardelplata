import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_CA_PATH = resolve(__dirname, "../certs/supabase-prod-ca-2021.crt");

/**
 * Opciones `ssl` para `pg.Client` contra Supabase Postgres.
 * Verifica el certificado del servidor (no usa rejectUnauthorized: false).
 *
 * Opcional en .env.local:
 *   SUPABASE_DB_SSL_CA=/ruta/a/custom-ca.pem
 */
export function pgSslOptions(env = process.env, connectionString = "") {
  const explicitCaPath = env.SUPABASE_DB_SSL_CA || env.DATABASE_SSL_CA;
  const caPath =
    explicitCaPath && existsSync(explicitCaPath)
      ? explicitCaPath
      : existsSync(DEFAULT_CA_PATH)
        ? DEFAULT_CA_PATH
        : null;

  const needsSsl =
    /sslmode=require/i.test(connectionString) ||
    /\.supabase\.com/i.test(connectionString) ||
    env.PGSSLMODE === "require";

  if (!needsSsl && !caPath) {
    return undefined;
  }

  if (caPath) {
    return {
      rejectUnauthorized: true,
      ca: readFileSync(caPath, "utf8"),
    };
  }

  return { rejectUnauthorized: true };
}

export function pgClientConfig(connectionString, env = process.env) {
  const ssl = pgSslOptions(env, connectionString);
  return ssl ? { connectionString, ssl } : { connectionString };
}