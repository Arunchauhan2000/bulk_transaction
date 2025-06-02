import app from "./app";
import { connectDB } from "./config/dbconnection";

const PORT = process.env.PORT || 4000;

(async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`⚡ Server running at http://localhost:${PORT}`);
  });
})();
