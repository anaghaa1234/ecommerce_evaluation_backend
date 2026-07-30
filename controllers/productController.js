const { log } = require ("console");
const Product = require("../models/Product"); 
const product = require("../models/Product");

exports.createProduct = async (req, res)=> {
    try {
        const {
            productName,
            description,
            price,
            quantity
        } = req.body;

        if(!productName || !description || !price || !quantity){
            return res.status(400).json({
                success: false,
                message: "please fill all the fields"
            });
        }

        const product = await product.create({
            productName,
            description,
            price,
            quantity
        });

        res.status(201). json({
            success: true,
            message: "Product created successfully",
            data: product,
        });
        
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
        
    }
}
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        if (!products) {
            return res.status(404).json({
                success: false,
                message: "Products not found",
            });

        }

        res.status(200).json({
            success: true,
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
}
exports.updateProduct = async (req, res) => {
    try {
        const { productName,
            description,
            price,
            quantity,
         } = req.body;



        const { id } = req.params;


        if (!productName || !description || !price || !quantity) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields"
            });
        }

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Product id is missing",
            });
        }

        const product = await Product.findByIdAndUpdate(id, req.body, {
            new: true,
            validators: true
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found!",
            });
        }
        res.status(200).json({
            success: true,
            message: "Product updated successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
}
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Product id is missing",
            });
        }

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found!",
            });
        }
        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
}

