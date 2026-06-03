import sql from "mssql";

const config = {
  server: process.env.SQL_SERVER_HOST || "localhost",
  port: Number(process.env.SQL_SERVER_PORT || 1433),
  database: process.env.SQL_SERVER_DATABASE || "dandaanoform",
  user: process.env.SQL_SERVER_USER || "Erfan",
  password: process.env.SQL_SERVER_PASSWORD || "134679",
  options: {
    encrypt: process.env.SQL_SERVER_ENCRYPT === "true",
    trustServerCertificate: process.env.SQL_SERVER_TRUST_CERT !== "false",
  },
};

let poolPromise;

export function getSqlPool() {
  if (!poolPromise) {
    poolPromise = new sql.ConnectionPool(config).connect();
  }

  return poolPromise;
}

export { sql };
