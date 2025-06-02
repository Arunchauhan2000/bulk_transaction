import express from "express";
import dotenv from "dotenv";
import delegatorRoutes from "./routes/delegatorRouter"; 
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("✅ API is up and running.");
});

// API routes
app.use("/api/delegator", delegatorRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`⚡ Server is running at: http://localhost:${PORT}`);
});

export default app; 

