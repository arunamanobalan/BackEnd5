const express = require("express");
const router = express.Router();

const productController = require("../controllers/products.controller");
const auth = require("../middlewares/admin.middleware");
const role = require("../middlewares/roleacc.middleware");

//https://localhost:8080/products/create
router.post("/create", auth, role("admin"),productController.createProduct);

router.get("/",productController.getallProduct);
router.get("/search", productController.searchProducts);


//https://localhost:8080/products/<id>
router.put("/:id", auth, role("admin"),productController.updateProduct);
router.delete("/:id", auth, role("admin"),productController.deleteProduct);
router.get("/:id", productController.getProductById);

module.exports = router;