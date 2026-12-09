import "dotenv/config";
import connectDB from "./db/index.js";
import app from "./app.js";

// Connect to the database and start the server using .then and .catch
connectDB()
  .then(() => {
    app.on("error", (err) => {
      console.error("Error starting the server:", err);
      process.exit(1); // Exit the process with an error code
    });

    app.listen(process.env.PORT || 3000, () => {
      console.log(`Server is running on port ${process.env.PORT || 3000}`);
    });

    app.get("/", (req, res) => {
      res.send("Hello World!");
    });

    console.log("Database connection established successfully.");
  })
  .catch((err) => {
    console.error("Error connecting to the database:", err);
    process.exit(1); // Exit the process with an error code
  });
