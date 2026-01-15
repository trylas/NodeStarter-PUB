import dotenv from "dotenv";
dotenv.config();

function getEnv(key: string, required = true): string {
  const value = process.env[key];
  if (required && !value) throw new Error(`Missing env variable: ${key}`);
  return value!;
}

export const NODE_ENV = getEnv("NODE_ENV", false) ?? "development";