import dotenv from "dotenv";
dotenv.config();

export const ENVVARS = {
  PORT: process.env.PORT!,
  MONGODB_URI: process.env.MONGODB_URI!,
  JWT_SECRET: process.env.JWT_SECRET!,
  GEMINI_PUBLIC_API_KEY: process.env.GEMINI_PUBLIC_API_KEY!,
};
