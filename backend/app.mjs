import express from "express";
import cors from "cors";
import routes from "./routes/index.mjs";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

export default app;
