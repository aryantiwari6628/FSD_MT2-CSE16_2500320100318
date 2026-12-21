const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

// POST - CREATE ORDER
router.post("/", async (req, res) => {
    try {
        const order = await Order.create({
            username: req.body.username,
            products: req.body.products,
            totalAmount: Number(req.body.totalAmount)
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET - ALL ORDERS
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find().populate("products.productId");

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET ORDER BY ID
router.get("/:id", async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("products.productId");

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json(order);

    } catch (error) {
        res.status(400).json({
            message: "Invalid order ID"
        });
    }
});

// UPDATE ORDER STATUS
router.put("/:id", async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order status updated",
            order
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE ORDER
router.delete("/:id", async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid order ID"
        });
    }
});

module.exports = router;