import "dotenv/config";
import { MongoClient } from "mongodb";
import { sampleProperties } from "./data/sampleProperties.js";

// Puts the sample properties in the database.
// Run: npm run seed
//
// Every sample gets `sample: true`. Running it again first removes the
// old samples, so you never get duplicates. Your real properties are never touched.

const client = new MongoClient(process.env.MONGODB_URI);

try {
  await client.connect();
  const properties = client.db().collection("properties");

  // 1. Remove old samples
  const removed = await properties.deleteMany({ sample: true });

  // 2. Add the new ones (newest first, one day apart)
  const docs = sampleProperties.map((property, i) => ({
    ...property,
    sample: true,
    createdAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
  }));
  await properties.insertMany(docs);

  console.log(`Removed ${removed.deletedCount} old samples, added ${docs.length} new ones.`);
} catch (error) {
  console.error("Seeding failed:", error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
