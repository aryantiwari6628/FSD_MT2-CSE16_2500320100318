
const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// POST - ADD TO CART
router.post("/", async (req, res) => {
    try {
        const cart = await Cart.create(req.body);

        res.status(201).json({
            message: "Product added to cart",
            cart
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET - ALL CART ITEMS
router.get("/", async (req, res) => {
    try {
        const carts = await Cart.find().populate("productId");

        res.status(200).json(carts);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET - USER CART BY USERNAME
router.get("/:username", async (req, res) => {
    try {
        const cart = await Cart.find({
            username: req.params.username
        }).populate("productId");

        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// PUT - UPDATE QUANTITY
router.put("/:id", async (req, res) => {
    try {
        const cart = await Cart.findByIdAndUpdate(
            req.params.id,
            { quantity: req.body.quantity },
            { new: true, runValidators: true }
        );

        if (!cart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Cart updated successfully",
            cart
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE - REMOVE FROM CART
router.delete("/:id", async (req, res) => {
    try {
        const cart = await Cart.findByIdAndDelete(req.params.id);

        if (!cart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Item removed from cart"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;
