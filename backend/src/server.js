import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/db.js";

connectDB().then(() => {
  const PORT = process.env.PORT || 4000;

  app.listen(PORT, () => {
    console.log(`Server đang chạy ở port ${PORT}`);
  });
});
