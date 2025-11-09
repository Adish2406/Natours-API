const mongoose = require("mongoose");
const app = require("./app");
require("dotenv").config();
console.log(
  "MONGODB_URL=",
  !!process.env.MONGODB_URL,
  process.env.MONGODB_URL
    ? process.env.MONGODB_URL.slice(0, 60) + "..."
    : "NOT SET"
);

const PORT = process.env.PORT || 8080;

// Connect to MongoDB using the connection string from the environment variables
 mongoose
   .connect(process.env.MONGODB_URL)
   .then(() => console.log("DB connected successfully."))
   .catch((error) => {
     console.log("DB connection failed.");
     console.error(error);
     process.exit(1);
   });


// Start the Express server on the specified port
try {
  app.listen(PORT, () => {
    console.log(`> Server running on port ${PORT}`);
  });
} catch (error) {
  console.error(`Error starting server: ${error}`);
}
