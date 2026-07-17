const express = require("express");
const router = express.Router();


const auth = require("../middlewares/admin.middleware");
const role = require("../middlewares/roleacc.middleware");

const orderController = require("../controllers/order.controller");

router.post("/", auth, orderController.createOrder);
router.get("/my-orders", auth, orderController.getMyOrders);
router.delete("/:id", auth, orderController.deleteOrder);

// status and order view (admin only)
router.get("/all",auth,role("admin"),orderController.getAllOrders);
router.put("/:id/status",auth,role("admin"),orderController.updateOrderStatus);

module.exports = router;