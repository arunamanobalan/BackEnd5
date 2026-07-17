// Order management
const mongoose = require("mongoose");
const Order = require("../models/order.model");
const Product = require("../models/product.model");
const Cart = require("../models/cart.model");



// method: POST
// Process: Delete the respective product
// route : public

const createOrder = async (req,res)=>{

try{


// get user's cart

const cart = await Cart.findOne({
    user:req.user._id
});


if(!cart || cart.products.length===0){

return res.status(400).json({

success:false,

message:"Cart is empty"

});

}



// extract product ids

const productIds =
cart.products.map(
item=>item.product
);



// get products

const dbProducts =
await Product.find({

_id:{
$in:productIds
}

});



if(dbProducts.length !== productIds.length){

return res.status(404).json({

success:false,

message:"Product not found"

});

}



// create map

const productMap = new Map(

dbProducts.map(product=>[

product._id.toString(),

product

])

);



let totalAmount=0;



for(const item of cart.products){


const product =
productMap.get(
item.product.toString()
);



if(!product){

return res.status(404).json({

message:"Product not found"

});

}



totalAmount += 
product.price * item.quantity;



}




// create order

const order =
await Order.create({

user:req.user._id,

products:cart.products,

totalAmount

});




// CLEAR CART AFTER ORDER

await Cart.findOneAndDelete({

user:req.user._id

});




return res.status(201).json({

success:true,

message:"Order placed successfully",

order

});



}
catch(error){


console.log(error);


res.status(500).json({

success:false,

message:error.message

});


}

};

// method: GET
// Process: user able to get the ordered products
// route : public

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).populate("products.product");

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// method: PUT
// Process: 
// route : CUSTOMER

// const updateOrder = async (req, res) => {
//   try {
//     const { products } = req.body;

//     const order = await Order.findById(req.params.id);

//     if (!order) {
//       return res.status(404).json({
//         message: "Order not found"
//       });
//     }

//     const productIds = products.map(
//       item => item.product
//     );

//     const dbProducts = await Product.find({
//       _id: { $in: productIds }
//     });

//     if (dbProducts.length !== productIds.length) {
//       return res.status(404).json({
//         message: "One or more products not found"
//       });
//     }

//     let totalAmount = 0;

//     for (const item of products) {
//       const product = dbProducts.find(
//         p => p._id.toString() === item.product
//       );

//       totalAmount += product.price * item.quantity;
//     }

//     order.products = products;
//     order.totalAmount = totalAmount;

//     await order.save();

//     res.status(200).json({
//       success: true,
//       order
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };


// method: DELETE
// Process: Delete the respective ordered product
// route : CUSTOMER

const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(
      req.params.id
    );

    if (!order) {
      return res.status(404).json({
        message: "Order Not Found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Order Deleted Successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// method: PUT
// Process: used to update the status of the particular order
// route : ADMIN

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status"
      });
    }

    const order = await Order.findById(
      req.params.id
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// method: GET
// Process: get all orderd products
// route : ADMIN

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("products.product");

    res.status(200).json({
      success: true,
      orders
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {createOrder, getMyOrders, deleteOrder, updateOrderStatus, getAllOrders};