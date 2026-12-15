export interface AppEnv {
  port: number;
  nodeEnv: "development" | "production" | "test";
  corsOrigins: string[];
  jwtSecret: string;
  cookieName: string;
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

  const jwtSecret = process.env.JWT_SECRET || "";
  if (nodeEnv === "production" && jwtSecret.length < 32) {
    throw new Error("JWT_SECRET must be set (min 32 chars) in production");
  }

  return {
    port: Number.isFinite(port) && port > 0 ? port : 4000,
    nodeEnv,
    corsOrigins,
    jwtSecret: jwtSecret || "dev-only-insecure-secret-change-in-production",
    cookieName: "isds_admin_token",
  };
}
