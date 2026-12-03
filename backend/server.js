import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDatabase } from "./config/database.js";
import internshipRoutes from "./routes/internshipRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

const allowedOrigin = process.env.CLIENT_URL || "http://localhost:5173";
app.use(cors({
  origin(origin, callback) {
    if (!origin || origin === allowedOrigin) return callback(null, true);
    callback(new Error("Origin not allowed"));
  }
}));

app.get("/api/health", (req, res) => {
  res.json({ status: "success", data: [{ service: "Student Internship Board API", ok: true }], pagination: null });
});
app.use("/api/internships", internshipRoutes);
app.use("/api/applications", applicationRoutes);
app.use(notFound);
app.use(errorHandler);

const port = Number(process.env.PORT) || 5000;

export async function startServer() {
  try {
    await connectDatabase();
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
  return app.listen(port, () => console.log(`Server running on port ${port}`));
}

if (process.argv[1]?.endsWith("server.js")) {
  startServer().catch((error) => {
    process.exit(1);
  });
}

export default app;
