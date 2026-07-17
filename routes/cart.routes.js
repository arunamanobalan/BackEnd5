const express=require("express");

const router=express.Router();

const auth=require("../middlewares/admin.middleware");

const cartController=require("../controllers/cart.controller");



router.post(
"/add",
auth,
cartController.addToCart
);



router.get(
"/",
auth,
cartController.getCart
);



router.delete(
"/:id",
auth,
cartController.removeCartItem
);



module.exports=router;