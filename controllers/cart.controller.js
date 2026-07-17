const Cart = require("../models/cart.model");



// ADD TO CART

exports.addToCart = async(req,res)=>{

try{


const {productId,quantity}=req.body;


let cart = await Cart.findOne({
    user:req.user._id
});



if(!cart){

cart = await Cart.create({

user:req.user._id,

products:[
{
product:productId,
quantity:quantity || 1
}
]

});


return res.status(201).json({
success:true,
cart
});

}



const existingItem =
cart.products.find(
item =>
item.product.toString() === productId
);



if(existingItem){

existingItem.quantity += quantity || 1;

}
else{

cart.products.push({

product:productId,

quantity:quantity || 1

});

}



await cart.save();



res.status(200).json({

success:true,
cart

});


}
catch(error){

res.status(500).json({

success:false,
message:error.message

});

}


};





// GET CART

exports.getCart = async(req,res)=>{


try{


const cart =
await Cart.findOne({
user:req.user._id
})
.populate("products.product");



res.json({

success:true,
cart

});


}
catch(error){

res.status(500).json({

message:error.message

});

}


};





// REMOVE ITEM

exports.removeCartItem = async(req,res)=>{


try{


const cart =
await Cart.findOne({
user:req.user._id
});



cart.products =
cart.products.filter(
item =>
item.product.toString() !== req.params.id
);



await cart.save();


res.json({

success:true,
cart

});


}
catch(error){

res.status(500).json({

message:error.message

});

}


};