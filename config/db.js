import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
let connecting;

// Connect to MongoDB once and reuse that connection.
// On Vercel every request may wake up the function, so we keep the
// promise and simply await it again instead of connecting twice.
export function connectDB() {
  if (!connecting) {
    connecting = client.connect().catch((error) => {
      connecting = undefined; // try again on the next request
      throw error;
    });
  }
  return connecting;
}

// Get the database anywhere in the app (after connectDB has finished)
export function getDB() {
  return client.db();
}
