const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "products"
            },
            quantity: {
            type: Number,
            required: true,
            min: 1
            }
        }
    ],
    totalAmount: {
        type: Number,
        required: true,
        min: 0
        },
    status: {
        type: String,
        enum: [
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled"
        ],
        default: "Pending"
    }
},
{ timestamps: true }
);

module.exports = mongoose.model("OrderDetails", orderSchema);