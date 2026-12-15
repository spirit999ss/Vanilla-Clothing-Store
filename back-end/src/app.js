import express from "express";
import { corsMiddleware } from "./config/cors.js";
import routes from "./routes/index.js";

const app = express();

app.use(corsMiddleware);
app.use(express.json());

// =====================================================
// Basic route
// =====================================================

app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀");
});

// =====================================================
// API routes
// =====================================================

app.use("/api", routes);

export default app;
