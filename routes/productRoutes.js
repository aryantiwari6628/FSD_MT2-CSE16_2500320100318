
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// POST - ADD PRODUCT
router.post("/", async (req, res) => {
    try {
        console.log("Received Product:", req.body);

        const product = await Product.create({
            productName: req.body.productName,
            category: req.body.category,
            price: Number(req.body.price),
            stock: Number(req.body.stock),
            description: req.body.description || ""
        });

        res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {
        console.log("PRODUCT ERROR:", error);
        res.status(400).json({
            message: error.message
        });
    }
});

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET PRODUCT BY ID
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({
            message: "Invalid product ID"
        });
    }
});

// DELETE PRODUCT
router.delete("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid product ID"
        });
    }
});

module.exports = router;
