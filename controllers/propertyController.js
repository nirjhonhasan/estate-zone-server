import { ObjectId } from "mongodb";
import { getDB } from "../config/db.js";

// Shortcuts to the collections
const properties = () => getDB().collection("properties");
const bookings = () => getDB().collection("bookings");

// Only these fields can be saved (so nobody can sneak in _id, sample, etc.)
const FIELDS = [
  "title",
  "description",
  "price",
  "purpose",
  "category",
  "location",
  "images",
  "amenities",
  "featured",
  "bedrooms",
  "bathrooms",
  "size",
  "yearBuilt",
  "parking",
  "furnished",
  "facing",
];
// Fields that can be cleared when editing
const OPTIONAL = ["bedrooms", "bathrooms", "size", "yearBuilt", "parking", "furnished", "facing"];

// Keep only the allowed fields from the request body
function pickFields(body = {}) {
  return Object.fromEntries(
    FIELDS.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]),
  );
}

// Basic checks (the website checks the form in more detail before sending)
function checkProperty(p) {
  if (!p.title || String(p.title).trim().length < 5) return "Title must be at least 5 characters.";
  if (!(Number(p.price) > 0)) return "Please enter a valid price.";
  if (!["sale", "rent"].includes(p.purpose)) return "Purpose must be sale or rent.";
  if (!p.location?.city) return "Please enter the city.";
  return null;
}

// "abc" -> ObjectId, or null when the id is not valid
const toId = (id) => (ObjectId.isValid(id) ? new ObjectId(id) : null);

// GET /api/properties  -> all properties (public)
export async function getAllProperties(req, res) {
  const result = await properties().find().sort({ createdAt: -1 }).toArray();
  res.json(result);
}

// GET /api/properties/:id  -> one property (signed-in users)
export async function getPropertyById(req, res) {
  const _id = toId(req.params.id);
  if (!_id) return res.status(400).json({ message: "Invalid id" });

  const result = await properties().findOne({ _id });
  if (!result) return res.status(404).json({ message: "Property not found" });
  res.json(result);
}

// POST /api/properties  -> add a new property (admins)
export async function createProperty(req, res) {
  const property = pickFields(req.body);
  const error = checkProperty(property);
  if (error) return res.status(400).json({ message: error });

  const result = await properties().insertOne({
    ...property,
    createdAt: new Date(),
    createdBy: req.user.id,
  });
  res.status(201).json({ id: String(result.insertedId) });
}

// PATCH /api/properties/:id  -> save changes (admins)
export async function updateProperty(req, res) {
  const _id = toId(req.params.id);
  if (!_id) return res.status(400).json({ message: "Invalid id" });

  const property = pickFields(req.body);
  const error = checkProperty(property);
  if (error) return res.status(400).json({ message: error });

  // Optional fields that were cleared in the form are removed
  const unset = Object.fromEntries(
    OPTIONAL.filter((key) => !(key in property)).map((key) => [key, ""]),
  );
  const result = await properties().updateOne(
    { _id },
    {
      $set: { ...property, updatedAt: new Date() },
      ...(Object.keys(unset).length ? { $unset: unset } : {}),
    },
  );
  if (result.matchedCount === 0) return res.status(404).json({ message: "Property not found" });

  // Keep the title in old requests up to date
  await bookings().updateMany(
    { "property.id": req.params.id },
    { $set: { "property.title": property.title } },
  );
  res.json({ id: req.params.id });
}

// DELETE /api/properties/:id  -> remove a property (admins). Its open requests are cancelled.
export async function deleteProperty(req, res) {
  const _id = toId(req.params.id);
  if (!_id) return res.status(400).json({ message: "Invalid id" });

  const result = await properties().deleteOne({ _id });
  if (result.deletedCount === 0) return res.status(404).json({ message: "Property not found" });

  await bookings().updateMany(
    { "property.id": req.params.id, status: { $in: ["pending", "approved"] } },
    { $set: { status: "cancelled", note: "Property was removed", updatedAt: new Date() } },
  );
  res.json({ deleted: true });
}
