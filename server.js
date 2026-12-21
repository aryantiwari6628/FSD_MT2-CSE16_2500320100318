
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.get("/", (req, res) => {
    res.send("E-Commerce Product Management API Running");
});

// Product Routes
const productRoutes = require("./routes/productRoutes");
app.use("/api/product", productRoutes);
const cartRoutes = require("./routes/cartRoutes");
app.use("/api/cart", cartRoutes);
const orderRoutes = require("./routes/orderRoutes");
app.use("/api/order", orderRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("E-Commerce Product Management API Running");
});

// MongoDB Connection
const PORT = process.env.PORT || 3005;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
});
