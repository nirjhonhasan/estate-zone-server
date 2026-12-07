import express from "express";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from "../controllers/propertyController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";

const router = express.Router();

// These paths start after "/api/properties" (see index.js)

// Public: anyone can see the list
router.get("/", getAllProperties);

// Signed-in users: full details of one property
router.get("/:id", verifyToken, getPropertyById);

// Admins only: add, edit, delete
router.post("/", verifyToken, verifyAdmin, createProperty);
router.patch("/:id", verifyToken, verifyAdmin, updateProperty);
router.delete("/:id", verifyToken, verifyAdmin, deleteProperty);

export default router;
