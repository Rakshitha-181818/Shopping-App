// routes/productRoutes.js
import express from "express";
// import productController from "../controllers/productController.js"; // Adjust path if needed
import { getProducts, getProductsByCategory, getProductById } from "../controllers/productController.js";

const router = express.Router();

// GET all products (this must come before :id)
router.get("/", getProducts);

// GET products by category
router.get("/category/:category", getProductsByCategory);

// GET single product by ID
router.get("/:id", getProductById);


export default router;
