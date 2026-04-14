import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./modules/auth/auth.routes.js"

export const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));


app.use("api/auth", authRoutes)

app.get("/", (req, res) => {
  res.json({
    message: "Live Tracking API Running 🚀",
  });
});

