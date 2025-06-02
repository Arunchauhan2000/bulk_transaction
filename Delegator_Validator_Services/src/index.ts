import app from "./app";
import { connectDB } from "./config/dbconnection";
import "reflect-metadata";

const PORT = process.env.PORT || 4000;

(async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`⚡ Server running at http://localhost:${PORT}`);
  });
})();
