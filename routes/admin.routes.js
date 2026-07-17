const express = require("express");
const router = express.Router();

const adminController = require("../controllers/admin.controller");

//https://localhost:8080/products/create
router.post("/register",adminController.register);
router.post("/login",adminController.login);


module.exports = router;