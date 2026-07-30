const express = require("express");
const app = express();
const databaseConnection = require("./config/databaseConnection");

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get("/", (req,res)=>{
    res.status(200).json({
        success: true,
        message: "API is running",
    });
});

app.use(async(req, res, next)=>{
    try {
        await databaseConnection();
        next();
    } catch (error) {
        next(error);
        
    }
});

const userRoutes = require("./routes/userRoutes");
// const productRoutes = require("./routes/productRoutes");

// app.use("/api/v1/product", productRoutes);
// app.use("/api/v1/user", userRoutes);

app.use((err, req, res, next)=> {
    res.status(500).json({
        success: false,
        message: err.message,
    });

});


module.exports = app;