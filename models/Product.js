const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
    productName:{
       type: String,
        minlength: [10, "ProductName should contain min 10 Characters"],
        maxlength: [50, "ProductName shouldn't exceed 50 characters"],
        required: [true, "ProductName is Missing"],
    },
    description:{
        type: String,
        minlength: [200, "Description should contain min 500 words"],
        required: [true, "Description is missing"],
    }, 
    price:{
        type: String,
        required:[true, "Rate is required"],
    },
    Quantity:{
        type: Number,
    }
    
});

const product = mongoose.model("product", productSchema);
module.exports = product;
