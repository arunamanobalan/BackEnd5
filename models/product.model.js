const mongoose = require("mongoose");

// new - a instance that refresh everytime an new data comes 
// it will refresh the key names, and won't allow to merge the previouse

const productSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    description:{
        type: String,
        required: true
    },
    category:{
        type: String,
        required: true
    },
    stock: {
        type: Number,
        default: 0
    },
    image: String
   },
 {
       timestamps: true
    }
    
);

const Product = mongoose.model("products", productSchema);
module.exports = Product;