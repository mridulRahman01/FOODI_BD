import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { config } from "./config.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";
import ordersRoutes from "./routes/orders.routes.js";
import restaurantsRoutes from "./routes/restaurants.routes.js";

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

// Security headers (CSP, X-Frame-Options, nosniff, HSTS in prod, …)
app.use(helmet());

// Only the known frontend origin may call this API with credentials.
app.use(
  cors({
    origin: config.clientOrigin,
    credentials: true,
    methods: ["GET", "POST"],
  })
);

// Small body limit — order payloads are tiny; anything big is abuse.
app.use(express.json({ limit: "50kb" }));
app.use(cookieParser());

// API responses are user-specific; never cache them.
app.use((_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

// Baseline limiter across everything (credential routes add stricter ones).
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many requests. Please slow down." },
  })
);

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/auth", authRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/restaurants", restaurantsRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(errorHandler);

export default app;
