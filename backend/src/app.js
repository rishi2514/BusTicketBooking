import express from "express";
import cors from "cors";

const app = express();

const normalizeOrigin = (value = "") =>
  value.trim().replace(/\/+$/, "").toLowerCase();

const corsOrigin = process.env.CORS_ORIGIN || "";
const allowedOrigins = corsOrigin
  .split(",")
  .map(normalizeOrigin)
  .filter(Boolean);

const corsOptions = {
  credentials: true,
  origin: (origin, callback) => {
    if (!origin) {
      return callback(null, true); // Allow requests with no origin (like mobile apps or curl requests)
    }

    const normalizedOrigin = normalizeOrigin(origin);

    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true); // Allow the request
    }

    return callback(new Error("Not allowed by CORS")); // Deny the request
  },
};

app.use(cors(corsOptions));

export default app;
