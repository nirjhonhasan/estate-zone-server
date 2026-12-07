import "dotenv/config";
import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGODB_URI);
async function run() {
  await client.connect();
  console.log("Connected to MongoDB");

  const db = client.db();
  // Example: const propertiesCollection = db.collection("properties");
}


run().catch(console.error);

app.get("/", (req, res) => {
  res.send("Estate server is running");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
