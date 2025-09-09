import express from "express";
import mongoose from "mongoose";
import Product from "../models/Product.js";

const router = express.Router();

// ✅ Get all products
export const getProducts=async (req, res) => {
  try {
    const { dressStyle,category } = req.query;   // e.g., /api/products?style=Casual
    let filter = {};

    if (dressStyle) {
      filter.dressStyle = dressStyle;  // assumes your Product schema has a "style" field
    }
    if (category) {
      filter.category = category;
    }
    const products = await Product.find();
    console.log("Fetched products:", products);
    res.json(products); // Final API response
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params.category;
    const products = await Product.find({ category });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get single product by _id only
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


