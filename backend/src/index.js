import "dotenv/config";
import connectDB from "./db/index.js";

connectDB()
  .then(() => {
    console.log("Database connection established successfully.");
  })
  .catch((err) => {
    console.error("Error connecting to the database:", err);
    process.exit(1); // Exit the process with an error code
  });
