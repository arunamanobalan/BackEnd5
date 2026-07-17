const express = require("express");
const app = express();
const cors = require('cors');  //to integrate frontend and backend (supporting middleware)
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const dotenv = require("dotenv");
dotenv.config(); // or require("dotenv").config();
app.use(cors());
app.use(express.json());

const dbConnection = require("./config/dbconnection.config");
const productRoutes = require("./routes/products.routes");
const adminRoutes = require("./routes/admin.routes");
const orderRoutes = require("./routes/order.routes");
const cartRoutes=require("./routes/cart.routes");
app.use(express.json());

//base endpoint, it is common for all our routes
app.use("/products",productRoutes);
app.use("/auth",adminRoutes);
app.use("/orders",orderRoutes);
app.use("/cart",cartRoutes);

dbConnection();

app.listen(process.env.PORT || 8080, () =>{
    console.log(`server is running on ${process.env.PORT || 8080}`)
});