
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// In-memory storage
let products = [];

let nextId = 1;

// a. CREATE A PRODUCT
app.post("/api/products", (req, res) => {
    const { name, price, description } = req.body;

    // Validate input
    if (!name || price === undefined || !description) {
        return res.status(400).json({
            message: "Name, price and description are required"
        });
    }

    if (typeof price !== "number" || price < 0) {
        return res.status(400).json({
            message: "Price must be a non-negative number"
        });
    }

    const newProduct = {
        id: nextId++,
        name,
        price,
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});


// b. GET A PRODUCT BY ID
app.get("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});


// c. GET ALL PRODUCTS
app.get("/api/products", (req, res) => {
    res.status(200).json({
        count: products.length,
        products
    });
});


// d. UPDATE A PRODUCT
app.put("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (name !== undefined) product.name = name;

    if (price !== undefined) {
        if (typeof price !== "number" || price < 0) {
            return res.status(400).json({
                message: "Price must be a non-negative number"
            });
        }
        product.price = price;
    }

    if (description !== undefined) {
        product.description = description;
    }

    res.status(200).json({
        message: "Product updated successfully",
        product
    });
});


// e. DELETE A PRODUCT
app.delete("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct
    });
});


// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
