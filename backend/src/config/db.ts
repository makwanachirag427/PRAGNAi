import mongoose from "mongoose";
import { ENVVARS } from "../utils/envVars";

export const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(ENVVARS.MONGODB_URI);
    console.log(
      `Database connected successfully with host ${conn.connection.host}`
    );
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error while connecting with database", error.message);
    }
    process.exit(1);
  }
};
