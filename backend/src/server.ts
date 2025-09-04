import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { ENVVARS } from "./utils/envVars";
import { connectDB } from "./config/db";

const app = express();
const PORT = ENVVARS.PORT || 5001;

app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());
app.use(cors());



app.listen(PORT, () => {
  connectDB();
  console.log(`Server is up and running on port http://localhost:${PORT}`);
});
