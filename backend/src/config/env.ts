export interface AppEnv {
  port: number;
  nodeEnv: "development" | "production" | "test";
  corsOrigins: string[];
}

export function loadEnv(): AppEnv {
  const port = Number(process.env.PORT || 4000);
  const rawEnv = process.env.NODE_ENV || "development";
  const nodeEnv: AppEnv["nodeEnv"] =
    rawEnv === "production" || rawEnv === "test" ? rawEnv : "development";

  const corsOrigins = (
    process.env.CORS_ORIGINS || "http://localhost:3000,https://isds-v2.vercel.app"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    port: Number.isFinite(port) && port > 0 ? port : 4000,
    nodeEnv,
    corsOrigins,
  };
}
