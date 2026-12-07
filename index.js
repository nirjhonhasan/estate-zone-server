import "dotenv/config"; // keep this first: loads .env
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import propertyRoutes from "./routes/propertyRoutes.js";

const app = express();
const port = process.env.PORT || 8000;

// Middleware
// Only our website may call this API from the browser (it sends the JWT in the Authorization header)
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());

// Make sure MongoDB is connected before any route runs
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// Routes
app.get("/", (req, res) => {
  res.send("Estate server is running");
});
app.use("/api/properties", propertyRoutes);

// Unknown route
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Any error inside a route ends here (Express 5 catches async errors too)
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "Something went wrong on the server." });
});

// Locally: start the server with `npm run dev`.
// On Vercel: Vercel runs the exported app itself, so we don't call listen().
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

export default app;
